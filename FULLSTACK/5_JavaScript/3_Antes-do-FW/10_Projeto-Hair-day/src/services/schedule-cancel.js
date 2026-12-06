import { apiConfig } from './api-config.js'

export async function scheduleCancel({ id }) {
    console.log(id)
    try {
        // id deve ser string para o server-json compreender. Se estiver como number no server.json, dará problema aqui.
        await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
            method: 'DELETE'
        })
        
        alert("Agendamento cancelado com sucesso!")
        
    } catch (error) {
        console.log(error)
        alert("Erro ao cancelar agendamento. Tente novamente.")
    }
}