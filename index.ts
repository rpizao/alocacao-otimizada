// ============================================================
//  Problema da Mochila — Simulador de Cenários
//  Node.js + TypeScript  |  Algoritmo: Programação Dinâmica
// ============================================================

// ── Tipos ────────────────────────────────────────────────────

interface Item {
    nome: string;
    custo: number;   // "peso" na mochila
    valor: number;   // benefício a maximizar
    categoria?: string;
}

interface Cenario {
    titulo: string;
    descricao: string;
    capacidade: number;
    unidadeCusto: string;   // ex.: "R$", "kg", "pts", "MB"
    unidadeValor: string;   // ex.: "ROI", "kcal", "pts"
    itens: Item[];
}

interface Resultado {
    itensSelecionados: Item[];
    custoTotal: number;
    valorTotal: number;
    eficiencia: number;       // valor / custo
    aproveitamento: number;   // % da capacidade usada
    tabelaDP: number[][];
}

// ── Algoritmo de Programação Dinâmica ────────────────────────

function resolverMochila(capacidade: number, itens: Item[]): Resultado {
    const n = itens.length;
    const W = capacidade;

    // Constrói tabela DP  (n+1) x (W+1)
    const dp: number[][] = Array.from({ length: n + 1 }, () =>
        new Array(W + 1).fill(0)
    );

    for (let i = 1; i <= n; i++) {
        const { custo, valor } = itens[i - 1];
        for (let w = 0; w <= W; w++) {
            dp[i][w] = dp[i - 1][w];
            if (custo <= w && dp[i - 1][w - custo] + valor > dp[i][w]) {
                dp[i][w] = dp[i - 1][w - custo] + valor;
            }
        }
    }

    // Rastreia quais itens foram escolhidos (backtracking)
    const selecionados: Item[] = [];
    let w = W;
    for (let i = n; i >= 1; i--) {
        if (dp[i][w] !== dp[i - 1][w]) {
            selecionados.unshift(itens[i - 1]);
            w -= itens[i - 1].custo;
        }
    }

    const custoTotal = selecionados.reduce((s, it) => s + it.custo, 0);
    const valorTotal = dp[n][W];
    const eficiencia = custoTotal > 0 ? valorTotal / custoTotal : 0;
    const aproveitamento = (custoTotal / capacidade) * 100;

    return { itensSelecionados: selecionados, custoTotal, valorTotal, eficiencia, aproveitamento, tabelaDP: dp };
}

// ── Helpers de exibição no console ───────────────────────────

const COR = {
    reset: '\x1b[0m',
    bold: '\x1b[1m',
    dim: '\x1b[2m',
    cyan: '\x1b[36m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    red: '\x1b[31m',
    white: '\x1b[37m',
};

function linha(char = '─', largura = 60): string {
    return char.repeat(largura);
}

function pad(texto: string, largura: number, dir: 'esq' | 'dir' = 'esq'): string {
    const s = String(texto);
    const diff = Math.max(0, largura - s.length);
    return dir === 'dir' ? ' '.repeat(diff) + s : s + ' '.repeat(diff);
}

function barra(pct: number, largura = 30): string {
    const preenchido = Math.round((pct / 100) * largura);
    const vazio = largura - preenchido;
    const cor = pct > 90 ? COR.green : pct > 60 ? COR.yellow : COR.red;
    return cor + '█'.repeat(preenchido) + COR.dim + '░'.repeat(vazio) + COR.reset;
}

function exibirCenario(cenario: Cenario, resultado: Resultado): void {
    const { titulo, descricao, capacidade, unidadeCusto, unidadeValor, itens } = cenario;
    const { itensSelecionados, custoTotal, valorTotal, eficiencia, aproveitamento } = resultado;

    console.log('\n' + COR.cyan + COR.bold + linha('═') + COR.reset);
    console.log(COR.cyan + COR.bold + `  📦  ${titulo}` + COR.reset);
    console.log(COR.dim + `  ${descricao}` + COR.reset);
    console.log(COR.cyan + linha('─') + COR.reset);

    // ── Todos os itens disponíveis ──
    console.log(COR.bold + '\n  Itens disponíveis:' + COR.reset);
    console.log(COR.dim +
        `  ${'Nome'.padEnd(28)} ${'Custo'.padStart(8)} ${'Valor'.padStart(8)}  ${'Efic.'.padStart(6)}` +
        COR.reset
    );
    console.log(COR.dim + '  ' + linha('─', 56) + COR.reset);

    const selecionadosNomes = new Set(itensSelecionados.map(i => i.nome));

    for (const item of itens) {
        const efic = (item.valor / item.custo).toFixed(2);
        const marcado = selecionadosNomes.has(item.nome);
        const cor = marcado ? COR.green : COR.dim;
        const icone = marcado ? '✔' : '○';
        console.log(
            cor +
            `  ${icone} ${pad(item.nome, 26)} ` +
            `${pad(String(item.custo) + ' ' + unidadeCusto, 8, 'dir')} ` +
            `${pad(String(item.valor) + ' ' + unidadeValor, 8, 'dir')}  ` +
            `${pad(efic, 6, 'dir')}` +
            COR.reset
        );
    }

    // ── Resultados ──
    console.log('\n' + COR.cyan + linha('─') + COR.reset);
    console.log(COR.bold + '\n  Solução ótima (DP):' + COR.reset);

    const nomesSel = itensSelecionados.map(i => `${COR.green}${i.nome}${COR.reset}`).join(', ');
    console.log(`\n  Itens selecionados : ${nomesSel}`);
    console.log(`  Quantidade         : ${COR.bold}${itensSelecionados.length}${COR.reset} de ${itens.length} itens`);
    console.log(
        `  Custo total        : ${COR.yellow}${custoTotal} ${unidadeCusto}${COR.reset}` +
        ` / ${capacidade} ${unidadeCusto} (capacidade)`
    );
    console.log(`  Valor total        : ${COR.green}${COR.bold}${valorTotal} ${unidadeValor}${COR.reset}`);
    console.log(`  Eficiência média   : ${eficiencia.toFixed(2)} ${unidadeValor}/${unidadeCusto}`);

    const pctStr = aproveitamento.toFixed(1) + '%';
    console.log(`  Aproveitamento     : ${barra(aproveitamento)} ${pctStr}`);

    // ── Comparativo com estratégia gulosa ──
    const guloso = simularGuloso(capacidade, itens);
    const diff = valorTotal - guloso.valorTotal;
    const sinal = diff > 0 ? COR.green + '+' : diff < 0 ? COR.red : '';

    console.log('\n' + COR.dim + linha('─', 60) + COR.reset);
    console.log(COR.bold + '  Comparativo com estratégia gulosa (maior efic. primeiro):' + COR.reset);
    console.log(`  Gulosa → valor: ${COR.yellow}${guloso.valorTotal} ${unidadeValor}${COR.reset}, DP → valor: ${COR.green}${valorTotal} ${unidadeValor}${COR.reset}`);
    console.log(`  Ganho do DP    : ${sinal}${diff} ${unidadeValor}${COR.reset}` + (diff === 0 ? ' (estratégias coincidem)' : ''));

    console.log('\n' + COR.cyan + linha('═') + COR.reset + '\n');
}

// ── Estratégia gulosa (para comparação) ──────────────────────

function simularGuloso(capacidade: number, itens: Item[]): { valorTotal: number; itensSelecionados: Item[] } {
    const ordenados = [...itens].sort((a, b) => b.valor / b.custo - a.valor / a.custo);
    let restante = capacidade;
    const selecionados: Item[] = [];
    for (const item of ordenados) {
        if (item.custo <= restante) {
            selecionados.push(item);
            restante -= item.custo;
        }
    }
    return { valorTotal: selecionados.reduce((s, i) => s + i.valor, 0), itensSelecionados: selecionados };
}

// ── Definição dos cenários ────────────────────────────────────

const CENARIOS: Cenario[] = [

    // 1. Seleção de projetos de TI
    {
        titulo: 'Seleção de projetos de TI',
        descricao: 'Aprovar projetos que maximizem valor de negócio com orçamento de esforço limitado.',
        capacidade: 25,
        unidadeCusto: 'pts',
        unidadeValor: 'val',
        itens: [
            { nome: 'Módulo de relatórios', custo: 8, valor: 12, categoria: 'Analytics' },
            { nome: 'API de pagamentos', custo: 13, valor: 20, categoria: 'Financeiro' },
            { nome: 'Refactor auth', custo: 5, valor: 7, categoria: 'Segurança' },
            { nome: 'App mobile v2', custo: 15, valor: 22, categoria: 'Mobile' },
            { nome: 'Dashboard de BI', custo: 10, valor: 14, categoria: 'Analytics' },
            { nome: 'Migração p/ K8s', custo: 12, valor: 15, categoria: 'Infra' },
            { nome: 'Chatbot de suporte', custo: 7, valor: 11, categoria: 'CX' },
            { nome: 'Notif. push', custo: 4, valor: 5, categoria: 'Mobile' },
        ],
    },

    // 2. Mochila de aventura (peso x utilidade)
    {
        titulo: 'Mochila de aventura',
        descricao: 'Trilha de 3 dias: levar o máximo de utilidade sem exceder 15 kg.',
        capacidade: 15,
        unidadeCusto: 'kg',
        unidadeValor: 'util',
        itens: [
            { nome: 'Barraca', custo: 4, valor: 10 },
            { nome: 'Saco de dormir', custo: 3, valor: 8 },
            { nome: 'Fogareiro', custo: 2, valor: 6 },
            { nome: 'Comida (3 dias)', custo: 5, valor: 9 },
            { nome: 'Kit primeiros socorros', custo: 1, valor: 7 },
            { nome: 'Filtro de água', custo: 1, valor: 8 },
            { nome: 'Câmera fotográfica', custo: 2, valor: 4 },
            { nome: 'Livro', custo: 1, valor: 2 },
            { nome: 'Roupa extra', custo: 2, valor: 5 },
            { nome: 'Lanterna', custo: 1, valor: 6 },
        ],
    },

    // 3. Alocação de banda (serviços em rede)
    {
        titulo: 'Alocação de banda em rede',
        descricao: 'Distribuir 100 Mbps de banda priorizando serviços críticos.',
        capacidade: 100,
        unidadeCusto: 'Mbps',
        unidadeValor: 'SLA',
        itens: [
            { nome: 'VoIP corporativo', custo: 10, valor: 30 },
            { nome: 'ERP (transações)', custo: 25, valor: 50 },
            { nome: 'Videoconferência', custo: 20, valor: 35 },
            { nome: 'Backup em nuvem', custo: 30, valor: 20 },
            { nome: 'CRM sincronização', custo: 15, valor: 28 },
            { nome: 'Monitoramento IoT', custo: 10, valor: 22 },
            { nome: 'E-mail corporativo', custo: 5, valor: 18 },
            { nome: 'CDN de assets', custo: 20, valor: 25 },
            { nome: 'Analytics em tempo real', custo: 25, valor: 40 },
        ],
    },

    // 4. Portfólio de investimentos
    {
        titulo: 'Portfólio de investimentos',
        descricao: 'Alocar R$ 50k maximizando retorno esperado anual (em R$ mil).',
        capacidade: 50,
        unidadeCusto: 'R$k',
        unidadeValor: 'R$k ret.',
        itens: [
            { nome: 'Fundo imobiliário A', custo: 10, valor: 14 },
            { nome: 'Ações VALE3', custo: 15, valor: 18 },
            { nome: 'Tesouro Direto 2027', custo: 5, valor: 6 },
            { nome: 'ETF S&P 500', custo: 20, valor: 22 },
            { nome: 'CDB 120% CDI', custo: 10, valor: 11 },
            { nome: 'Startup Series A', custo: 25, valor: 40 },
            { nome: 'Ouro (EFT)', custo: 10, valor: 9 },
            { nome: 'Cripto basket', custo: 15, valor: 30 },
        ],
    },
];

// ── Execução principal ────────────────────────────────────────

function main(): void {
    console.log('\n' + COR.bold + COR.magenta);
    console.log('╔══════════════════════════════════════════════════════════╗');
    console.log('║   PROBLEMA DA MOCHILA — Simulador de Cenários            ║');
    console.log('║   Algoritmo: Programação Dinâmica O(n·W)                 ║');
    console.log('╚══════════════════════════════════════════════════════════╝');
    console.log(COR.reset);

    for (const cenario of CENARIOS) {
        const resultado = resolverMochila(cenario.capacidade, cenario.itens);
        exibirCenario(cenario, resultado);
    }

    console.log(COR.bold + '  Todos os cenários processados.\n' + COR.reset);
}

main();