export interface Tarefa {
    nome: string;
    esforco: number;   // Tempo estimado pelo time para completar a tarefa ("peso" na mochila)
    valorAgregado: number;   // Valor agregado da entrega informado pela área de negócios
    eficiencia?: number;  // Valor ponderado (valor agregado / esforço), calculado posteriormente
}

export const buscaLocal = (backlog: Tarefa[], capacidade: number): Tarefa[] => {
    // Ordena o backlog por eficiência (valor agregado / esforço) em ordem decrescente
    backlog.sort((a, b) => (b.eficiencia! - a.eficiencia!));

    // Selecionando ótimo local usando a heurística gulosa
    let solucaoGulosa: Tarefa[] = [];
    let capacidadeRestante = capacidade;
    for (const tarefa of backlog) {
        if (tarefa.esforco <= capacidadeRestante) {
            solucaoGulosa.push(tarefa);
            capacidadeRestante -= tarefa.esforco;
        }
    }
    return solucaoGulosa;
};

export const calcularEficiencia = (tarefa: Tarefa): number => {
    return tarefa.valorAgregado / tarefa.esforco;
};

export const calcularValorTotal = (solucao: Tarefa[]): number => {
    return solucao.reduce((total, tarefa) => total + tarefa.valorAgregado, 0);
};

export const calcularEsforcoTotal = (solucao: Tarefa[]): number => {
    return solucao.reduce((total, tarefa) => total + tarefa.esforco, 0);
};

export const verificarNovoOtimoLocalEncontrado = (novaSolucao: Tarefa[], melhorSolucaoAtual?: Tarefa[]): boolean => {
    if (melhorSolucaoAtual === undefined) {
        return true; // Se não houver uma melhor solução atual, qualquer nova solução é considerada um ótimo local
    }
    const valorTotal = calcularValorTotal(novaSolucao);
    const melhorValor = calcularValorTotal(melhorSolucaoAtual);
    return valorTotal > melhorValor; // Retorna true se a nova solução for melhor que a melhor solução atual
};