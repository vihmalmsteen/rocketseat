/* EXPORTACOES */

//jeito 1
export function add(a, b) {
    return a + b
}

export function sub(a, b) {
    return a - b
}


// jeito 2
function soma(a, b, c) {
    return a + b + c
}


function subtracao(a, b, c) {
    return a - b - c
}

export { soma, subtracao }   // acessar no arquivo principal

