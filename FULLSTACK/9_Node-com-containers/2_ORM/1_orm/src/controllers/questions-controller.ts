import { Request, Response } from "express"
import { prisma } from "../../prisma"

class QuestionsController {
  async index(request: Request, response: Response) {
    const questions = await prisma.question.findMany({
      where: { 
        title: { 
          contains: request.query.title?.toString().trim(),
          mode: 'insensitive'
         }
       },
       orderBy: { createdAt: 'desc' }
    })
    return response.json(questions)
  }

  async create(request: Request, response: Response) {
    const { title, content, user_id } = request.body
    await prisma.question.create({ data: { title, content, userId: user_id } })
    return response.status(201).json({resultado:"Cadastrado com sucesso."})
  }

  async update(request: Request, response: Response) {
    const { id } = request.params
    const { title, content, user_id } = request.body
    await prisma.question.update({ where: { id }, data: {title, content, userId: user_id} })
    return response.json({resultado:"Atualizado com sucesso."})
  }

  async remove(request: Request, response: Response) {
    const { id } = request.params
    await prisma.question.delete({ where: { id } })
    return response.json({resultado:"Removido com sucesso."})
  }
}

export { QuestionsController }
