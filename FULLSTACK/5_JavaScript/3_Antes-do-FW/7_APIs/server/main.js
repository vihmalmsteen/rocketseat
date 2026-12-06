// npm run server

/* FETCH COM THEN */
// requisicao simples, nem precisava de uma constante
const exemplo1 = fetch('http://localhost:3333/products')
.then((response) => { return response.json() })                    // tem que ter return
.then((data) => { console.log('data1:\n', data) })



// requisicao simples, nem precisava de uma constante, com tratamento de erro básico
const exemplo2 = fetch('http://localhost:3333/products')
.then((response) => { 
    if (!response.ok) {
        throw new Error('Request failed!')
    }
    return response.json() 
})
.then((data) => { console.log('data2:\n', data) })
.catch((error) => { console.log(error) })





/* FETCH COM ASYNC AWAIT */

// exemplo simples, precisa de constantes para armazenar as etapas. 
async function exemplo3() {
    const response = await fetch('http://localhost:3333/products')
    const data = await response.json()
    return data
}

const data3 = await exemplo3()
console.log('data3:\n', data3)



// exemplo com params
async function exemplo4(id) {
    const response = await fetch(`http://localhost:3333/products/${id}`)
    const data = await response.json()
    return data
}

const data4 = await exemplo4(1)
console.log('data4:\n', data4)



/*
NOTA: usar THEN ou ASYNC AWAIT depende do caso. Em React, por exemplo, só THEN é possível
em useEffect.
*/




/* FETCH COM POST */

// exemplo para cadastrar um produto na API (via form)
const productName = document.querySelector('#name')
const productPrice = document.querySelector('#price')
const productForm = document.querySelector('form')

productForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    fetch('http://localhost:3333/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },           // dizendo a tipagem dos dados enviados
        body: JSON.stringify({
            id: new Date().getTime().toString(),
            name: productName.value,
            price: productPrice.value
        })
    })

    // checando o cadastro (que esta indo para o arquivo server.json)
    await fetch('http://localhost:3333/products')
    .then((response) => { return response.json() })
    .then((data) => { console.log('data5:\n', data) })
})
