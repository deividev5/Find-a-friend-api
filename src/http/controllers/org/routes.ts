import { FastifyInstance } from 'fastify'
import { registerController } from './register.js'

export async function orgRoutes(app: FastifyInstance) {
  app.post('/register', registerController)
}
