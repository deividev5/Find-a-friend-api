import { FastifyInstance } from 'fastify'
import { registerController } from './register.js'
import { authenticateController } from './authenticate.ts'

export async function orgRoutes(app: FastifyInstance) {
  app.post('/register', registerController)

  app.post('/sessions', authenticateController)
}
