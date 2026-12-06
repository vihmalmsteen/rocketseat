import request from 'supertest'
import { describe } from "node:test"
import { app } from './app'

describe('products', () => {
    test('should list products', async () => {
        const response = await request(app).get('/products')
        console.log(response.body)
        
        expect(response.status).toBe(200)
    })
})

