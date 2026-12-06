import dayjs from 'dayjs'
import { apiConfig } from './api-config.js'

export async function scheduleFetchByDay({ date }) {

    try {
        // faz a requisicao e converte para json
        const response = await fetch(`${apiConfig.baseURL}/schedules`)
        const data = await response.json()

        // filtra os agendamentos pelo dia selecionado
        const dailySchedules = data.filter((schedule) => 
            dayjs(date).isSame(dayjs(schedule.when), 'day')
        )
        return dailySchedules

    } catch (error) {
        console.log(error)
        alert("Erro ao buscar os agendamentos do dia selecionado. Tente novamente.")
    }

}
