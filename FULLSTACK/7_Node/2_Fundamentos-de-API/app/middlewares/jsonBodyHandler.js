export async function jsonBodyHandler(req, res) {
    // Adc cada chunk de dados no buffers.
    const buffers = []

    // Coleta os chunks de dados da requisição
    for await (const chunk of req) {
        buffers.push(chunk)
    }

    try {
        // Concatena os chunks e converte para string. Em seguida, converte a string para JSON.
        req.body = JSON.parse(Buffer.concat(buffers).toString())
        console.log(req.body)
    } catch (error) {
        req.body = null
    }

    res.setHeader('Content-type', 'application/json')
}
