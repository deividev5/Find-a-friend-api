import { z } from 'zod'
import { RegisterUseCase } from '@/use-cases/register.js'
import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'
import { UserAlreadyExistsError } from '@/use-cases/errors/user-already-exists-error.ts'

export async function registerController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  // Validação dos dados de entrada usando Zod
  const registerBodySchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(6),
    cep: z.string(),
    phone: z.string(),
    address: z.string(),
    city: z.string(),
    state: z.string(),
  })

  // Extração e validação dos dados do corpo da requisição
  const { name, email, password, cep, phone, address, city, state } =
    registerBodySchema.parse(request.body)

  // Chamada do caso de uso para registrar o usuário
  try {
    // Instanciação do repositório de organizações e do caso de uso de registro
    const prismaOrgsRepository = new PrismaOrgsRepository()
    const registerUseCase = new RegisterUseCase(prismaOrgsRepository)

    // Execução do caso de uso de registro com os dados validados
    await registerUseCase.execute({
      name,
      email,
      password,
      cep,
      phone,
      address,
      city,
      state,
    })
    // Tratamento de erros específicos relacionados ao registro de usuário
  } catch (err) {
    if (err instanceof UserAlreadyExistsError) {
      return reply.status(409).send({ message: err.message })
    }

    throw err
  }

  // Retorno de resposta de sucesso
  return reply.status(201).send()
}
