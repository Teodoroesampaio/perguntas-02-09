const nomes = ["Adrian", "Pedro", "Samuel", "vitor", "Matheus", "Samuel S", "Samuel B"];

export function aleatorio (lista){
    const posicao = Math.floor(Math.random()* lista.length);
    return lista[posicao];
}

export const nome = aleatorio(nomes)