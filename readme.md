# Problema da Mochila - Otimização de Alocação de Força de Trabalho

## Descrição do Problema

Este projeto implementa uma solução para otimizar a alocação de força de trabalho em um time, utilizando a metaheurística **Iterated Local Search (ILS)**, baseada no clássico Problema da Mochila.

## Contexto

A alocação eficiente de recursos é fundamental para maximizar o retorno sobre investimento em projetos de desenvolvimento. Cada membro da equipe possui um custo (esforço) associado e contribui com um valor agregado ao negócio. O desafio é determinar qual combinação de força de trabalho (membros do time) deve ser alocada, respeitando as restrições de capacidade, para maximizar o benefício em cada entrega.
As entregas serão dimensionadas por semana, aqui denominadas `Sprints`, sendo cada Sprint a medida de tempo que restringe os limites da força de trabalho do time.

## Parâmetros do Modelo

### Capacidade da Mochila
- **Definição**: Capacidade total do time em termos de horas disponíveis ou throughput máximo
- **Restrição**: A soma dos esforços dos membros selecionados não pode exceder a capacidade

### Valor de Cada Item (Membro do Time)
- **Definição**: Valor ponderado = (Valor Agregado ao Negócio) / (Esforço Requerido)
- **Interpretação**: Razão entre o retorno esperado e o custo de alocação
- **Objetivo**: Selecionar membros com melhor razão custo-benefício

### Esforço
- **Definição**: Custo associado à alocação de cada membro (horas, recursos, complexidade)
- **Unidade**: Medida de consumo da capacidade da mochila

### Valor Agregado ao Negócio
- **Definição**: Retorno esperado da alocação de cada membro (monetário, impacto em métricas-chave)
- **Métrica**: Contribuição para objetivos estratégicos

## Metaheurística: Iterated Local Search (ILS)

O ILS é aplicado para encontrar alocações de força de trabalho de alta qualidade através de:

1. **Construção da Solução Inicial**: Seleção gulosa de membros com melhor razão valor/esforço
2. **Busca Local**: Melhoria iterativa da solução atual
3. **Perturbação**: Serão implementados ciclos de **realocação da força de trabalho** afim de verificar se a redistribuição de esforços em diferentes "squads" pode trazer melhores resultados.
    Operadores que modificam a solução:
    **Swap orientada ao maior esforço**
    - **Remoção**: Remove tarefas de alto esforço
    - **Inclusão**: Inclui tarefas com menor esforço e melhor valor agregado
    **Swap orientada ao menor valor ponderado**
    - **Remoção**: Remove tarefas de menor valor ponderado (menos eficiente)
    - **Inclusão**: Inclui tarefas com maior valor agregado
    **Troca múltipla aleatória**
    - **Remoção**: Remove N tarefas
    - **Inclusão**: Inclui M tarefas, sempre respeitando a capacidade ociosa
4. **Critério de Aceitação**: Aceitar novas soluções se forem melhores que o último resultado

## Formulação Matemática

```
Maximizar: ∑(i ∈ S) valor_i

Sujeito a: ∑(i ∈ S) esforço_i ≤ capacidade_time

Onde:
- S: conjunto de membros selecionados
- valor_i: valor agregado ao negócio do membro i
- esforço_i: esforço requerido do membro i
- capacidade_time: capacidade máxima disponível
```

## Aplicação Prática

Este modelo é útil para:
- Planejamento de sprints e alocação de recursos
- Otimização de custo-benefício em projetos
- Decisões de contratação e alocação de equipes
- Balanceamento de carga de trabalho

## Executando a Solução

[Instruções de execução a adicionar]

## Resultados Esperados

A solução ILS fornecerá:
- Alocação ótima ou próxima à ótima de força de trabalho
- Máximo valor agregado dentro das restrições de capacidade
- Análise de trade-offs entre membros do time

## Melhorias futuras

Considerando as melhores práticas de desenvolvimento e a adesão ao apelo atual do mercado, serão criadas novos critérios para perturbação e aceite.
Tais como:

1. **Weighted Shortest Job First**: Seleção prioritária das tarefas de menor peso ponderado primeiro.
Muito utilizado nas metodologias ágeis, o WSJL considera a urgência da entrega, assim como os impactos negativos em caso de atraso, riscos mitigados pela solução além do valor agregado da entrega.
2. **Interdependência entre as tarefas**: Considerar para todos os critérios os pré requisitos de cada tarefa, priorizando as tarefas que possuem maior capacidade para "travar" o andamento do trabalho.