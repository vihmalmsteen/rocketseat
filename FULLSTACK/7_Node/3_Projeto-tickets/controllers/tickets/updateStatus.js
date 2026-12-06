export function updateStatus({req, res, database}) {
    const { id } = req.params
    const { solution } = req.body ?? null
    console.log(solution)
    database.update('tickets', id, {status: 'closed', solution})
    return res.end('status updated')
}