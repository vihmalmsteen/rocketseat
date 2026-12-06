import { add, sub, soma, subtracao } from './main.js'

/*
import * as calc from './main.js'


Importa tudo que é acessível no arquivo (que foi exportado de lá).
Mas, como o nome é calc pelo alias, para chamar (ex):
calc.add(1, 2)
*/



const result1 = add(1, 2) // add

const result2 = sub(1, 2) // sub

const result3 = soma(1, 2, 3) // soma

const result4 = subtracao(1, 2, 3) // subtracao


console.log(
    'result1: ', result1,
    'result2: ', result2,
    'result3: ', result3,
    'result4: ', result4
)
