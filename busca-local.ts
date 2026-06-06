import { Tarefa } from "./app";

export const buscarOtimoLocal = (backlog: Tarefa[], capacidade: number): Tarefa[] => {
    // Ordena o backlog por valor ponderado (valor agregado / esforço) em ordem decrescente
    backlog.sort((a, b) => (b.valorPonderado! - a.valorPonderado!));

    // Selecinando primeiro ótimo local usando a heurística gulosa
    let solucaoGulosa: Tarefa[] = [];
    let capacidadeRestante = capacidade;
    for (const tarefa of backlog) {
        if (tarefa.esforco <= capacidadeRestante) {
            solucaoGulosa.push(tarefa);
            capacidadeRestante -= tarefa.esforco;
        }
    }
    // Remove as tarefas selecionadas do backlog
    backlog = backlog.filter(t => !solucaoGulosa.includes(t));
    return solucaoGulosa;
};

export const calcularValorPonderado = (tarefa: Tarefa): number => {
    return tarefa.valorAgregado / tarefa.esforco;
};

export const calcularValorTotal = (solucao: Tarefa[]): number => {
    return solucao.reduce((total, tarefa) => total + tarefa.valorAgregado, 0);
};

export const calcularEsforcoTotal = (solucao: Tarefa[]): number => {
    return solucao.reduce((total, tarefa) => total + tarefa.esforco, 0);
};

export const buscaLocal = (solucaoInicial: Tarefa[], capacidade: number): Tarefa[] => {
    let melhorSolucao = solucaoInicial;
    let melhorValor = calcularValorTotal(melhorSolucao);
    let melhorEsforco = calcularEsforcoTotal(melhorSolucao);
    return melhorSolucao;
};