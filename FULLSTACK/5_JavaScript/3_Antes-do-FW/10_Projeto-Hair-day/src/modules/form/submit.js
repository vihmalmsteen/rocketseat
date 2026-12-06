import dayjs from 'dayjs'
import { scheduleNew } from '../../services/schedule-new.js';
import { schedulesDay } from '../schedules/load.js';


const form = document.querySelector('form');
const selectedDate = document.querySelector('#date');
const clientName = document.querySelector('#client');

const todayDate = dayjs(new Date()).format('YYYY-MM-DD');

// carregar a data atual no formulario
selectedDate.value = todayDate;

// setar uma data minima (nao pode ser antes de hoje)
selectedDate.min = todayDate;


form.onsubmit = async (e) => {
    e.preventDefault();
    
    const hourSelected = document.querySelector('.hour-selected');

    try {
        const name = clientName.value.trim();
        if (!name) {
            return alert('Informe o nome do cliente.');
        }

        const date = selectedDate.value;
        if (!date) {
            return alert('Selecione uma data.');
        }

        if(!hourSelected) {
            return alert('Selecione um horário.');
        }

        // recupera somente a hora
        const [hour] = hourSelected.innerText.split(':');

        // insere a hora na data
        const when = dayjs(selectedDate.value).add(hour, 'hour');

        // gera um id
        const id = new Date().getTime().toString();

        // faz o agendamento
        await scheduleNew({ id, name, when })

        // recarrega os agendamentos
        await schedulesDay();

        // limpa o formulario
        clientName.value = '';

    } catch (error) {
        alert('Não foi possível agendar.');
        console.log(error)
    }
}

