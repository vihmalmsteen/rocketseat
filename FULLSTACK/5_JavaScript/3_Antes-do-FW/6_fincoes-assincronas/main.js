/*
Temporizadores

São funções que aguardam um tempo antes de executar uma função.

  . setTimeout -> Funcao que executa uma função depois de um tempo especificado.
  . setInterval -> Função que fica executando uma função a cada intervalo especificado.
*/

setTimeout(() => {
    console.log('Executando após 2 segundos (2000ms)...')
}, 2000)


setInterval(() => {
    console.log('Executando a cada 2 segundos (2000ms)...')
}, 2000)



/*
Funções assíncronas 

As funções assíncronas permitem que uma aplicação execute tarefas assíncronas. 
Isso pode ser feito com o uso de callbacks, promises ou manipulando o fluxo de eventos.

  . Promise
  . async await
  . event loop

Prioridade e ordem de execucao das funções assíncronas

  . Prioridade:
  . Ordem de execução:
*/


/*
Promise

Promises (promessas) em JavaScript sao usadas para lidar com operações assíncronas. 
Elas ajudam a lidar com tarefas assíncronas e garantem que o código seja executado de
forma assíncrona. Métodos de promise:

  . then()
  . catch()
  . finally()
*/


function asyncFunction() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulando uma operação assíncrona
            const randomBind = Math.random();
            const isSuccess = randomBind < 0.5 ? false : true;
            if (isSuccess) {
                resolve('Operação concluída');
            } else {
                reject('Operação falhou');
            }
        }, 2000)
    })
}

const retorno = asyncFunction();
console.log(retorno);              // Retorna pending porque a execucao é assíncrona.

// Executando a promise (aguardando-a resolver)
asyncFunction()
.then((res) => {
    console.log(res)
})
.catch((err) => {
    console.log(err)
})
.finally(() => {
    console.log('Operação concluída')
})


/*
async await

Outro meio de lidar com operações assíncronas em JavaScript, o async await 
permite que você escreva códigos assíncronos de maneira mais concisa e legível.
*/

async function asincAwait() {
    const result = await asyncFunction()
    console.log(result)
}

asincAwait()



/*
event loop

O event loop em JavaScript é responsável por executar tarefas assíncronas e 
processos de I/O. Algumas características do JS:

  . Single threaded -> apenas uma tarefa por vez pode ser executada. 
  . No-blocking -> Não trava o contexto da execução.
  . Concurrent -> As tarefas assíncronas concorrem entre si pelo processamento.
  . Asynchronous -> Por não bloquear a execução das tarefas, precisa de um 
                    paradigma assincrono para organizar a ordem de execução das coisas.

Resumo:
    1. execucao de código: O codigo sincrono é executado de cima pra baixo, empilhando
    e desempenhando funções conforme necessário.
    2. eventos assíncronos: Quando ocorrem eventos assíncronos, como uma requisição 
    concluída, o callback correspondente é enfileirado na fila de callbacks.
    3. Verificação do event loop: Ele verifica a pilha de chamadas e a fila de callbacks.
    Se a pilha estiver vazia, ele move um callback da fila de callbacks para a fila de chamadas.
    4. microtasks: Antes de verificar novamente a fila de callbacks, o 
    event loop executa todas as microtask pendentes.
*/

// (1) síncrono -> executa imediatamente, sendo impresso primeiro no console
console.log(1)

// (3) assíncrono -> 'queueMicrotask' add um microtask na fila. Microtasks são executadas antes de temporaizadores e promisses
queueMicrotask(() => {
    console.log(2)
})

// (5) Assíncrono -> mais demorado, leva 1 segundo para ser executado (temporizador, macrotask)
setTimeout(() => {
    console.log(3)
}, 1000)

// (2) síncrono -> executa imediatamente após o primeiro, pois os demais são assíncronos e esperarão na fila
console.log(4)

// (4) assíncrono -> quando a promise for resolvida, uma microtask é executada
Promise.resolve().then(() => {
    console.log(5)
})


// ordem de impressao: 1, 4, 2, 5, 3