export function hoursClick() {
    const hours = document.querySelectorAll('.hour-available');

    hours.forEach((available) => {
        available.addEventListener('click', (selected) => {
            
            // remove a classe de selecao de todas as li de horario (garante que só um fique selecionado)
            hours.forEach((hour) => {
                hour.classList.remove('hour-selected');
            })

            // selecionando o horiario desejado clicado
            selected.target.classList.add('hour-selected');
        })
    })
}
