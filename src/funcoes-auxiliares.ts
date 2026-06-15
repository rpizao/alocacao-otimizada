export const definirIndicesAleatoriosUnicos = (tamanho: number): number[] => {
    const indices: number[] = [];
    while (indices.length < 2) {
        const indiceAleatorio = Math.floor(Math.random() * tamanho);
        if (!indices.includes(indiceAleatorio)) {
            indices.push(indiceAleatorio);
        }
    }
    return indices;
}
