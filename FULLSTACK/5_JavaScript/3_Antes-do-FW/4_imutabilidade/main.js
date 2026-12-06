/*
IMUTABILIDADE

A imutabilidade em JavaScript se refere ao conceito de não alterar o estado ou o 
valor de uma variável ou objeto uma vez que ele foi criado. Em vez de modificar 
um objeto ou estrutura de dados existente, você cria uma nova instância com as 
alterações desejadas. Isso é especialmente útil em programação funcional e em 
bibliotecas que implementam gerenciamento de estado, como o Redux.

Por que usar imutabilidade?
Facilidade de rastreamento de mudanças: Quando os dados são imutáveis, é mais 
fácil rastrear e debugar mudanças, pois você pode sempre referenciar um estado anterior.

Evitar efeitos colaterais indesejados: Alterar objetos ou variáveis diretamente pode 
causar efeitos colaterais, onde mudanças em uma parte do código impactam outras 
partes de maneira inesperada.

Facilitar a comparação de estados: Em muitas aplicações, especialmente as que utilizam UI 
reativa, é importante saber rapidamente se um estado mudou. Com dados imutáveis, 
você pode simplesmente comparar referências em vez de fazer comparações profundas.

Como implementar imutabilidade?
Aqui estão algumas técnicas comuns para trabalhar de forma imutável em JavaScript:

Objetos e Arrays:

Use métodos como map, filter e reduce para manipular arrays.
Para objetos, use a desestruturação (spread operator, ...) ou métodos como Object.assign().
*/


// Exemplo com Array
const frutas = ['banana', 'abacaxi', 'morango'];
const novaFruta = 'laranja';
const novoArray = [...frutas, novaFruta];
console.log(frutas);       // ['banana', 'abacaxi', 'morango']
console.log(novoArray);    // ['banana', 'abacaxi', 'morango', 'laranja']


// Exemplo com Object
const adress = {
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA'
};
const newAdress = { ...adress, city: 'San Diego' };
console.log(adress);     // { street: '123 Main St', city: 'Anytown', state: 'CA' }
console.log(newAdress);  // { street: '123 Main St', city: 'San Diego', state: 'CA' }



/*
O princípio da imutabilidade é importante para evitar efeitos colaterais indesejados.

O que é imutável?
Estruturas de dados imutáveis, como objetos e arrays, são imutáveis por padrão. 
Isso significa que você não pode alterar o estado ou o valor de uma variável ou objeto 
uma vez que ele foi criado.
*/

// book foi criado e nao pode ser alterado
const book = {
    title: '1984',
    author: 'George Orwell',
    year: 1949
};

// newBook foi criado a partir de book, inclusive alterando uma propriedade ('year')
const newBook = { ...book, year: 2020 };
console.log(book);     // { title: '1984', author: 'George Orwell', year: 1949 }
console.log(newBook);  // { title: '1984', author: 'George Orwell', year: 2020 }


// outro livro foi criado a partir de book, incluindo a propriedade 'pages'
const anotherBook = {
    ...book,
    pages: 500
};
console.log(book);        // { title: '1984', author: 'George Orwell', year: 1949 }
console.log(anotherBook); // { title: '1984', author: 'George Orwell', year: 1949, pages: 500 } 

// usando o rest operador para remover propriedades
const {year, ...lastBook} = book


console.log(book);        // { title: '1984', author: 'George Orwell', year: 1949 }
console.log(lastBook);    // { title: '1984', author: 'George Orwell' }