import express, { Request, Response } from "express"
import { knex } from './database/knex'

const app = express()
app.use(express.json())

app.get("/", async (request: Request, response: Response) => {
  response.json({ message: "Hello World!" })
})


/* Knex methods routes */

app.post('/courses', async (request: Request, response: Response) => {
  const { name, description } = request.body
  // await knex('courses').insert({ name, description })
  await knex.raw('INSERT INTO courses (name, description) VALUES (?, ?)', [name, description])
  response.status(201).json({ name, description })
})

app.get('/courses', async (request: Request, response: Response) => {
  const courses = await knex('courses').select('*')
  response.json(courses)
})

app.put('/courses/:id', async (request: Request, response: Response) => {
  const { id } = request.params
  console.log(id)
  const { name, description } = request.body
  await knex('courses').where({ id }).update({ name, description })
  response.json({ name, description })
})

app.delete('/courses/:id', async (request: Request, response: Response) => {
  const { id } = request.params
  await knex('courses').where({ id }).delete()
  response.end(`Registro ${id} removido.`)
})


// rotas da tabela modules
app.post('/modules', async (request: Request, response: Response) => {
  interface Module {
    name: string;
    description: string;
    course_id: number; // ou string, dependendo do tipo do seu ID
  }
  
  const data:Module[] = request.body
  
  data.forEach(async (element) => {
    const { name, description, course_id } = element
    await knex('modules').insert({ name, description, course_id })
  });
  response.status(201).end('Dados inseridos com sucesso.')
})

app.get('/modules', async (request: Request, response: Response) => {
  const modules = await knex('modules').select('*')
  response.json(modules)
})

app.get('/modules/:id', async (request: Request, response: Response) => {
  const { id } = request.params
  const modules = await knex('modules')
  .select('modules.name as modulo', 'courses.name as curso')
  .join('courses', 'courses.id', 'modules.course_id')
  .where({ 'modules.course_id': id })
  response.json(modules)
})

app.listen(3333, () => console.log(`Server is running on port 3333`))
