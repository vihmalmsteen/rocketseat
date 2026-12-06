export function update({req, res, database}) {
    const { id } = req.params
    const { equipment } = req.body ?? null
    const { description } = req.body ?? null
    const updatedAt = new Date()
    
    database.update('tickets', id, {equipment, description, updated_at: updatedAt})

    return res.writeHead(200).end(JSON.stringify({id, equipment, description, updatedAt}, null, 2))
}