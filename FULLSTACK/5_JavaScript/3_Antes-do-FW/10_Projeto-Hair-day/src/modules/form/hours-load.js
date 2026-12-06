import dayjs from 'dayjs';
import { openingHours } from '../../utils/opening-hours.js';
import { hoursClick } from './hours-click.js';

const hours = document.querySelector('#hours')

export function hoursLoad({ date, dailySchedules }) {
    
    // limpa a lista de horarios
    hours.innerHTML = '';

    // obtem a lista de horários ocupados
    const unavailableHours = dailySchedules.map((schedule) => {
        return dayjs(schedule.when).format('HH:mm');
    })


    const opening = openingHours.map((hour) => {
        //recupera somente a hora
        const [scheduleHour,] = hour.split(':');
        // add a hora na data e verifica se está no passado (sendo antes, isBefore, que a data atual)
        const isHourPast = dayjs(date).add(scheduleHour, 'hour').isBefore(dayjs());
        
        // verifica se o horário está disponível (disponível se não tiver sido selecionado antes e não estiver no passado)
        const available = !unavailableHours.includes(hour) && !isHourPast;

        return {
            hour,
            available
        }
    })

    // renderizar os horarios
    opening.forEach((hour) => {
        const li = document.createElement('li');
        li.classList.add('hour');
        li.classList.add(hour.available ? 'hour-available' : 'hour-unavailable');
        li.setAttribute('data-period', hour.available ? 'available' : 'unavailable');
        li.innerHTML = hour.hour;

        if(hour.hour === '9:00') {
            hoursHeaderAdd('Manhã')
        } else if (hour.hour === '13:00') {
            hoursHeaderAdd('Tarde')
        } else if (hour.hour === '18:00') {
            hoursHeaderAdd('Noite')
        }

        hours.appendChild(li);
    })
    
    
    // add o evento de click nos horários disponíveis
    hoursClick()

}



function hoursHeaderAdd(title){
    const liHeader = document.createElement('li');
    liHeader.classList.add('hour-period');
    liHeader.textContent = title;
    hours.appendChild(liHeader);
}

