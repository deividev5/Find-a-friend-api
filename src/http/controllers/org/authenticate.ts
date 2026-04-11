import { z } from 'zod'
import { FastifyRequest, FastifyReply } from 'fastify'
import { InvalidCredentialsError } from '@/use-cases/errors/invalid-credentials-error.ts'
import { makeAuthenticateUseCase } from '@/use-cases/factories/make-authenticate-use-case.ts'

export async function authenticateController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  // Validação dos dados de entrada usando Zod
  const authenticateBodySchema = z.object({
    email: z.email(),
    password: z.string().min(6),
  })

  // Extração e validação dos dados do corpo da requisição
  const { email, password } = authenticateBodySchema.parse(request.body)

  // Chamada do caso de uso para registrar o usuário
  try {
    // Criação da instância do caso de uso de autenticação
    const authenticateUseCase = makeAuthenticateUseCase()

    // Execução do caso de uso de registro com os dados validados
    const { org } = await authenticateUseCase.execute({
      email,
      password,
    })

    // Gerando um token JWT para o usuário autenticado
    const token = await reply.jwtSign(
      {},
      {
        sign: {
          sub: org.id,
        },
      },
    )

    return reply.send({ token })
    // Tratamento de erros específicos relacionados ao registro de usuário
  } catch (err) {
    if (err instanceof InvalidCredentialsError) {
      return reply.status(401).send({ message: err.message })
    }

    throw err
  }
}
