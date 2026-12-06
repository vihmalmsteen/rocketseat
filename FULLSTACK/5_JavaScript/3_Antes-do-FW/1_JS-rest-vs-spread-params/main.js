/*
Em JavaScript, "rest parameters" e "spread syntax" são dois conceitos que, apesar de 
parecerem semelhantes e usarem a mesma notação (...), são usados em contextos diferentes 
e têm propósitos distintos. Vamos esclarecer a diferença entre eles:

REST PARAMS (...)
Os rest parameters permitem que você represente um número indefinido de argumentos 
como um array. Isso é útil quando você não sabe quantos argumentos podem ser passados 
para uma função. A sintaxe é usada na definição de funções.
*/


function soma(...numeros) {
    return numeros.reduce((acc, num) => acc + num, 0);
}

console.log(soma(1, 2, 3, 4)); // Saída: 10




/*
SPREAD PARAMS (...)
A spread syntax é usada para expandir (ou "espalhar") elementos de um array 
ou objeto em uma nova estrutura. É frequentemente utilizada para passar elementos 
de um array como argumentos para uma função ou para combinar arrays ou objetos.
*/

const numeros = [1, 2, 3];
const novoNumeros = [0, ...numeros, 4];

console.log(novoNumeros); // Saída: [0, 1, 2, 3, 4]

function soma(a, b, c) {
    return a + b + c;
}

console.log(soma(...numeros)); // Saída: 6
