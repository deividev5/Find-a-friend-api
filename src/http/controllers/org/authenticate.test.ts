import request from 'supertest'
import { app } from '@/app.js'
import { afterAll, beforeAll, it, expect, describe } from 'vitest'

describe('Autenticação (e2e)', () => {
  // Antes de cada teste executar, espere a aplicação ficar pronta.
  beforeAll(async () => {
    await app.ready()
  })

  // Depois de cada teste terminar, feche a aplicação.
  afterAll(async () => {
    await app.close()
  })

  it('should be able to authenticate', async () => {
    // Criamos uma organização antes para testa a rota sessions de autenticação
    await request(app.server).post('/register').send({
      name: 'John Doe',
      email: 'john.doe@example.com',
      cep: '12345-678',
      password: 'password',
      phone: '1234567890',
      address: '123 Main St',
      city: 'Anytown',
      state: 'Anystate',
    })

    // Eviando um os dado para a rota post, para fazer um registro de usuário
    const response = await request(app.server).post('/sessions').send({
      email: 'john.doe@example.com',
      password: 'password',
    })

    // Esperamos que o staus code da nossa solicitação seja de 200(deu certo)
    expect(response.statusCode).toEqual(200)
    expect(response.body).toEqual({
      token: expect.any(String),
    })
  })
})
