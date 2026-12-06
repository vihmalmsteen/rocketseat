/*
Resumo
map()       ->   é usado para transformar elementos em um novo array.
filter()    ->   serve para criar um novo array com elementos que atendem a uma condição.
reduce()    ->   é útil para agregar todos os elementos em um único valor.
findIndex() ->   retorna o índice do primeiro elemento que satisfaz uma condição.
find()      ->   retorna o primeiro elemento que satisfaz uma condição.
every()     ->   verifica se todos os elementos passam por uma condição.
some()      ->   verifica se pelo menos um elemento passa por uma condição.
*/


/*
1. map()
O método map() executa uma funcao de callback sobre cada elemento de um array original.
Esse método não altera o array original.
Seu retorno é um novo array com o mesmo tamanho do array original, com o resultado 
das funções de callback.

Sintaxe:
const newArray = array.map((element, index, array) => {
  // corpo da função
});

*/
let nums = [1, 2, 3, 4];
const doubled = numbers.map(num => num * 2);
console.log(doubled); // Saída: [2, 4, 6, 8]



const products = ['teclado','mouse','monitor']


// ex1: percorrendo os itens do array
const ex1 = products.map((product) => {
     console.log(product)
})

// ex2: devolve o próprio array (cada resultado da função e um item do array)
const ex2 = products.map((product) => {
    return product
})
console.log(ex2)

// ex3: percorrendo os itens do array (devolve array com tudo maiusculo)
let ex3 = products.map((product) => {
    return product.toUpperCase()
})
console.log(ex3)

// ex4: percorrendo os itens do array (devolve array de objs)
let ex4 = products.map((product) => {
    return {
        name: product,
        price: Math.floor(Math.random() * 100)
    }
})
console.log(ex4)


// ex5: percorrendo os itens do array (devolve array de objs com preços corrigidos)
function corrige_preco(preco, percent, mais_ou_menos) {
    let novo_preco = mais_ou_menos == 'mais' ? preco + preco * percent / 100 : preco - preco * percent / 100
    return novo_preco
}

const produtos = [
    { nome: 'teclado', preco: 100 },
    { nome: 'mouse', preco: 50 },
    { nome: 'monitor', preco: 200 }
]

let novo_preco = produtos.map((item) => {
    return corrige_preco(item.preco, 10, 'mais')
})
console.log(novo_preco)







/*
2. filter()
O método filter() cria um novo array com todos os elementos que passam em 
um teste implementado por uma função fornecida. 
O método filter() é útil para manipular arrays e retornar um novo array ao final do processo
em que os elementos do array original devam corresponder a um critério.
Assim como map(), ele também não altera o array original.

Sintaxe:
const newArray = array.filter((element, index, array) => {
  // corpo da função que retorna true ou false
});
*/
nums = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // Saída: [2, 4, 6]




let linguagens = ['java', 'python', 'php', 'c++', 'c#', 'javascript']

// ex1: retornando as linguagens que comecem com a letra 'c'
let ex5 = linguagens.filter((linguagem) => {
    return linguagem[0] == 'c'
})
console.log(ex5)   // [ 'c++', 'c#' ]


//ex2: retornando os itens promocionados
let promo = [
    { nome: 'teclado', preco: 100, promocao: true },
    { nome: 'mouse', preco: 50, promocao: false },
    { nome: 'monitor', preco: 200, promocao: true },
]

let ex6 = promo.filter((item) => {
    return item.promocao === true
})
console.log(ex6)




/*
3. reduce()
Utilizado para reduzir um array a um único valor, o método reduce() executa uma 
função redutora sobre cada elemento do array resultando em um único valor.
É frequentemente utilizado para somar valores, mas pode ser usado para 
várias outras operações de agregação.

Sintaxe:
const result = array.reduce((accumulator, currentValue, index, array) => {
  // corpo da função
}, initialValue);
*/
nums = [1, 2, 3, 4];
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // Saída: 10



let numbers = [1, 2, 3, 4, 5]
let ex12 = numbers.reduce((acc, currentValue, index) => {
    console.log('acc: ', acc)
    console.log('current value: ', currentValue)
    console.log('index: ', index)


    console.log('soma: ', acc + currentValue)
    console.log('###########################')
    return acc + currentValue
}, 0)
console.log(ex12)   // return -> 15



/*
4. findIndex()
O método findIndex() retorna o índice do primeiro elemento em um array 
que satisfaz a função de teste fornecida. Caso não encontre, retorna -1.

Sintaxe:
const index = array.findIndex((element, index, array) => {
  // corpo da função que retorna true ou false
});
*/
nums = [1, 3, 5, 7];
const indexes = numbers.findIndex(num => num > 4);
console.log(indexes); // Saída: 2



let values = [1, 2, 3, 4, 5]
let ex7 = values.findIndex((value) => {
    return value > 3
})
console.log(ex7)   // 3 (index)
console.log(values[ex7])   // 4



/*
5. find()
O método find() retorna o valor do primeiro elemento em um array que 
satisfaz a função de teste fornecida. Caso não encontre, retorna undefined.

Sintaxe:
const foundItem = array.find((element, index, array) => {
  // corpo da função que retorna true ou false
});
*/
nums = [4, 9, 16, 25];
const found = numbers.find(num => num > 10);
console.log(found); // Saída: 16



let frutas = [ 
    { nome: 'banana', preco: 5 }, 
    { nome: 'abacaxi', preco: 10 }, 
    { nome: 'morango', preco: 15 },
    { nome: 'laranja', preco: 20 }
]

let ex8 = frutas.find(fruta => {
    return fruta.preco > 10
})
console.log(ex8)      // { nome: 'morango', preco: 15 }




/*
6. every()
O método every() testa se todos os elementos do array passam por um teste 
implementado por uma função fornecida. Retorna true se todos os elementos 
satisfazem a condição; caso contrário, retorna false.

Sintaxe:
const allPass = array.every((element, index, array) => {
  // corpo da função que retorna true ou false
});
*/
nums = [2, 4, 6, 8];
const allEven = numbers.every(num => num % 2 === 0);
console.log(allEven); // Saída: true


let pessoas = [
    { nome: 'João', idade: 16 },
    { nome: 'Maria', idade: 18 },
    { nome: 'Pedro', idade: 20 },
    { nome: 'Ana', idade: 17 }
]

// Se todas podem dirigir (maiores de 18 anos)
let ex9 = pessoas.every((pessoa) => {
    return pessoa.idade >= 18
})
console.log(ex9)   // false

// Se todas podem votar (maiores de 16 anos)
let ex10 = pessoas.every((pessoa) => {
    return pessoa.idade >= 16
})
console.log(ex10)    // true




/*
7. some()
O método some() testa se pelo menos um dos elementos no array passa pelo teste 
implementado por uma função fornecida. Retorna true se pelo menos um elemento 
satisfaz a condição; caso contrário, retorna false.

Sintaxe:
let anyPass = array.some((element, index, array) => {
  // corpo da função que retorna true ou false
});
*/
nums = [1, 2, 3, 4];
const hasEven = numbers.some(num => num % 2 === 0);
console.log(hasEven); // Saída: true



pessoas = [
    { nome: 'João', idade: 16 },
    { nome: 'Maria', idade: 18 },
    { nome: 'Pedro', idade: 20 },
    { nome: 'Ana', idade: 17 }
]

// Se pelo menos uma pessoa pode dirigir (maiores de 18 anos)
let ex11 = pessoas.some((pessoa) => {
    return pessoa.idade >= 18
})
console.log(ex11)   // true








