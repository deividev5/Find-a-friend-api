import { describe, beforeAll, afterAll, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '@/app.ts'

describe('Register Org controller (E2E)', () => {
  // Antes de cada teste executar, espere a aplicação ficar pronta.
  beforeAll(async () => {
    await app.ready()
  })

  // Depois de cada teste terminar, feche a aplicação.
  afterAll(async () => {
    await app.close()
  })

  it('should be able to register', async () => {
    // Eviando um os dado para a rota post, para fazer um registro de organização
    const response = await request(app.server).post('/register').send({
      name: 'John Doe',
      email: 'john.doe@example.com',
      cep: '12345-678',
      password: 'password',
      phone: '1234567890',
      address: '123 Main St',
      city: 'Anytown',
      state: 'Anystate',
    })

    // Esperamos que o staus code da nossa solicitação seja de 201(deu certo)
    expect(response.statusCode).toEqual(201)
  })
})
