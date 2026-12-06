import { scheduleCancel } from '../../services/schedule-cancel.js'
import { schedulesDay } from './load.js';

const periods = document.querySelectorAll('.period');

// gerar evento de click para cada lista
periods.forEach((period) => {

    // captura o evento de click
    period.addEventListener('click', async (e) => {
        if(e.target.classList.contains('cancel-icon')) {
            const item = e.target.closest('li')
            console.log(item) // check

            // pega o id do agendamento a ser removido
            const { id } = item.dataset

            // confirma se quer mesmo remover
            if(id) {
                const isConfirm = confirm('Cancelar agendamento?')

                // se confirmar, cancelar e recarregar a lista de agendamentos
                if(isConfirm) {
                    console.log('id -> ', id)
                    await scheduleCancel({ id })
                    await schedulesDay()
                }
            }
        }
    })
})