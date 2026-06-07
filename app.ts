// ============================================================
//  Problema da Mochila — Metaheurística: ILS
//  Cenário: Para uma sprint de desenvolvimento, o time de produto 
//  precisa priorizar um conjunto de tarefas (backlog) com base no
//  esforço estimado e no valor agregado para o negócio.
//  O objetivo é selecionar as tarefas que maximizem o valor agregado
//  dentro da capacidade de esforço disponível para a sprint.
//  Duração da sprint: 1 semana (capacidade de 100 pontos de esforço)
//  Autor: Rafael Pizão
// ============================================================

import { buscaLocal, calcularEficiencia, calcularValorTotal, verificarNovoOtimoLocalEncontrado } from "./busca-local";
import { definirIndicesAleatoriosUnicos } from "./funcoes-auxiliares";

export interface Tarefa {
    nome: string;
    esforco: number;   // Tempo estimado pelo time para completar a tarefa ("peso" na mochila)
    valorAgregado: number;   // Valor agregado da entrega informado pela área de negócios
    eficiencia?: number;  // Valor ponderado (valor agregado / esforço), calculado posteriormente
}

// Inicializando variáveis
const capacidadeAtual = 100;
// Ajustando a capacidade para 90 e 110 pontos de esforço para verificar se encontramos um ótimo local melhor
const capacidadesTeste = [capacidadeAtual, 90, 110];
let otimoLocal: Tarefa[] | undefined = undefined;

//  Backlog de tarefas a serem priorizadas, com esforço e valor agregado estimados
let backlog: Tarefa[] = [
    { nome: "Cadastro de usuários", esforco: 5, valorAgregado: 18 },
    { nome: "Login de usuários", esforco: 3, valorAgregado: 15 },
    { nome: "Recuperação de senha", esforco: 5, valorAgregado: 14 },
    { nome: "Perfil do usuário", esforco: 8, valorAgregado: 20 },
    { nome: "Dashboard inicial", esforco: 13, valorAgregado: 28 },
    { nome: "Listagem de clientes", esforco: 8, valorAgregado: 19 },
    { nome: "Cadastro de clientes", esforco: 5, valorAgregado: 17 },
    { nome: "Edição de clientes", esforco: 5, valorAgregado: 16 },
    { nome: "Exclusão de clientes", esforco: 3, valorAgregado: 7 },
    { nome: "Pesquisa de clientes", esforco: 5, valorAgregado: 18 },
    { nome: "Exportação CSV", esforco: 8, valorAgregado: 14 },
    { nome: "Relatório financeiro", esforco: 21, valorAgregado: 35 },
    { nome: "Relatório de vendas", esforco: 13, valorAgregado: 25 },
    { nome: "Integração WhatsApp", esforco: 21, valorAgregado: 42 },
    { nome: "Integração Email", esforco: 13, valorAgregado: 22 },
    { nome: "Upload de documentos", esforco: 8, valorAgregado: 16 },
    { nome: "Notificações em tempo real", esforco: 21, valorAgregado: 38 },
    { nome: "Controle de permissões", esforco: 13, valorAgregado: 30 },
    { nome: "Auditoria de ações", esforco: 13, valorAgregado: 24 },
    { nome: "API pública", esforco: 21, valorAgregado: 34 },
    { nome: "Monitoramento de erros", esforco: 8, valorAgregado: 23 },
    { nome: "Histórico de atividades", esforco: 8, valorAgregado: 20 },
    { nome: "Favoritos", esforco: 3, valorAgregado: 8 },
    { nome: "Tema claro/escuro", esforco: 5, valorAgregado: 10 },
    { nome: "Dashboard analítico", esforco: 34, valorAgregado: 60 },
    { nome: "Integração PIX", esforco: 21, valorAgregado: 50 },
    { nome: "Integração ERP", esforco: 34, valorAgregado: 65 },
    { nome: "Workflow de aprovação", esforco: 21, valorAgregado: 48 },
    { nome: "Assinatura eletrônica", esforco: 21, valorAgregado: 46 },
    { nome: "Aplicativo mobile", esforco: 55, valorAgregado: 90 }
];
// Calcula o valor ponderado para cada tarefa no backlog
backlog = backlog.map(tarefa => ({
    ...tarefa,
    eficiencia: calcularEficiencia(tarefa)  // Calcula o valor ponderado para cada tarefa
}));

for (const capacidade of capacidadesTeste) {
    const otimoLocalValorPonderado = buscaLocal(backlog, capacidade);

    // Ótimo local definido pelo valor total agregado das tarefas selecionadas
    console.log(`Solução para capacidade de ${capacidade} pontos de esforço:`);
    console.table(otimoLocalValorPonderado.map(t => ({ Nome: t.nome, Esforço: t.esforco, "Valor Agregado": t.valorAgregado, "Eficiência": t.eficiencia })));
    console.log(`Ótimo local: ${calcularValorTotal(otimoLocalValorPonderado)}.`);

    if (verificarNovoOtimoLocalEncontrado(otimoLocalValorPonderado, otimoLocal)) {
        otimoLocal = otimoLocalValorPonderado; // Atualiza o ótimo local se a nova solução for melhor
        console.log("Novo ótimo local encontrado após Swap!");
    }

    // Swap orientada ao maior esforço
    backlog.sort((a, b) => (b.esforco - a.esforco));
    const backlogSemTarefaMaiorEsforco = backlog.filter((_, i) => i !== 0); // Remove a tarefa de maior esforço (Aplicativo mobile, 55 pontos) para abrir espaço para outras tarefas menores
    const novaSolucao = buscaLocal(backlogSemTarefaMaiorEsforco, capacidade);
    console.log("Solução após Swap:");
    console.table(novaSolucao.map(t => ({ Nome: t.nome, Esforço: t.esforco, "Valor Agregado": t.valorAgregado, "Eficiência": t.eficiencia })));
    console.log(`Ótimo local: ${calcularValorTotal(novaSolucao)}.`);

    if (verificarNovoOtimoLocalEncontrado(novaSolucao, otimoLocal)) {
        otimoLocal = novaSolucao; // Atualiza o ótimo local se a nova solução for melhor
        console.log("Novo ótimo local encontrado após Swap!");
    }

    // Swap orientada ao menor valor ponderado
    backlog.sort((a, b) => (a.eficiencia! - b.eficiencia!));
    const backlogSemTarefaMenorValorPonderado = backlog.filter((_, i) => i !== 0); // Remove a tarefa de menor valor ponderado para abrir espaço para outras tarefas
    const segundaSolucao = buscaLocal(backlogSemTarefaMenorValorPonderado, capacidade);
    console.log("Solução após Swap (Menor Valor Ponderado):");
    console.table(segundaSolucao.map(t => ({ Nome: t.nome, Esforço: t.esforco, "Valor Agregado": t.valorAgregado, "Eficiência": t.eficiencia })));
    console.log(`Ótimo local: ${calcularValorTotal(segundaSolucao)}.`);

    if (verificarNovoOtimoLocalEncontrado(segundaSolucao, otimoLocal)) {
        otimoLocal = segundaSolucao; // Atualiza o ótimo local se a nova solução for melhor
        console.log("Novo ótimo local encontrado após Swap (Menor Valor Ponderado)!");
    }

    // Troca múltipla aleatória
    // Trocar 3 tarefas aleatórias e adicionando outras no lugar, também de forma aleatória...
    const indicesAleatorios = definirIndicesAleatoriosUnicos(backlog.length);
    const backlogSemTarefasAleatorias = backlog.filter((_, i) => !indicesAleatorios.includes(i));
    const terceiraSolucao = buscaLocal(backlogSemTarefasAleatorias, capacidade);
    console.log("Solução após Troca Múltipla:");
    console.table(terceiraSolucao.map(t => ({ Nome: t.nome, Esforço: t.esforco, "Valor Agregado": t.valorAgregado, "Eficiência": t.eficiencia })));
    console.log(`Ótimo local: ${calcularValorTotal(terceiraSolucao)}.`);

    if (verificarNovoOtimoLocalEncontrado(terceiraSolucao, otimoLocal)) {
        otimoLocal = terceiraSolucao; // Atualiza o ótimo local se a nova solução for melhor
        console.log("Novo ótimo local encontrado após Troca Múltipla!");
    }
}

console.log("Ótimo local final encontrado:");
console.table(otimoLocal?.map(t => ({ Nome: t.nome, Esforço: t.esforco, "Valor Agregado": t.valorAgregado, "Eficiência": t.eficiencia })));
console.log(`Valor total agregado do ótimo local final: ${calcularValorTotal(otimoLocal!)}.`);