import fastify from 'fastify'
import { ZodError, z } from 'zod'
import { orgRoutes } from './http/controllers/org/routes.ts'
import { env } from './env/index.ts'
import fastifyJwt from '@fastify/jwt'

// Criando uma instância do Fastify
export const app = fastify()

// Registrando o plugin de JWT do Fastify com a chave secreta definida nas variáveis de ambiente
app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
})

// Configurando o manipulador de erros global para o aplicativo Fastify
app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: 'Validation error.', issues: z.treeifyError(error) })
  }

  if (env.NODE_ENV !== 'production') {
    console.error(error)
  } else {
    // TODO: Here we should log to a external tool like DataDog/NewRelic/Sentry
  }

  return reply.status(500).send({ message: 'Internal server error.' })
})

app.register(orgRoutes)
