import { describe } from 'node:test'
import { sum } from '../src/sum'

// bloco 'sum'
describe('sum', () => {

    let sumResult: number

    beforeAll(() => {
        console.log('antes de todos os testes')
        sumResult = 11                                      // setando um valor para uma variável (antes dos testes)
    })

    // teste 1
    test('sum', () => {
        const result = sum(4, 7)
        expect(Number.isInteger(result)).toBe(true)         // Verifica se o resultado é um inteiro
        expect(result).toBe(sumResult)                      // Verifica se o resultado é 11
    })
    
    // teste 2
    test('sum', () => {
        const result = sum(3, 8)
        expect(Number.isInteger(result)).toBe(true)         // Verifica se o resultado é um inteiro
        expect(result).toBe(sumResult)                      // Verifica se o resultado é 11
    })

    afterAll(() => {
        console.log('depois de todos os testes')
        sumResult = 0                                       // redefinindo o valor da variável (depois dos testes)
        console.log(sumResult)
    })
})

/* Importando a FN 'sum' da aplicação e testando seu resultado que deve ser um número inteiro de valor 10 (expect). */