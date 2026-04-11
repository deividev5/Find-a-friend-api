import { expect, test, describe, beforeEach } from 'vitest'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in-memory-orgs-repository.ts'
import { AuthenticateUseCase } from './authenticte.ts'
import { hash } from 'bcryptjs'
import { InvalidCredentialsError } from './errors/invalid-credentials-error.ts'

describe('Authenticate Use Case', () => {
  // Variáveis para armazenar a instância do repositório de organizações e do caso de uso de registro
  let orgsRepository: InMemoryOrgsRepository
  let sut: AuthenticateUseCase

  /* O beforeEach é executado antes de cada teste, garantindo que tenhamos uma
    instância limpa do repositório e do caso de uso para cada teste */
  beforeEach(() => {
    orgsRepository = new InMemoryOrgsRepository()
    sut = new AuthenticateUseCase(orgsRepository)
  })
  test('should be able to authenticate a user', async () => {
    // Criamos um usuário com um email
    await orgsRepository.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      cep: '12345-678',
      password_hash: await hash('password', 6),
      phone: '1234567890',
      address: '123 Main St',
      city: 'Anytown',
      state: 'Anystate',
    })

    // Executamos o caso de uso de autenticação para autenticar um usuário
    const { org } = await sut.execute({
      email: 'john.doe@example.com',
      password: 'password',
    })

    // Se o usuário for criando com sucesso ele deve possuir um ID
    expect(org.id).toEqual(expect.any(String))
  })

  test('should not be able to authenticate with wrong email', async () => {
    // Executando o caso de uso de autenticação com um email incorreto
    await expect(
      () =>
        sut.execute({
          email: 'johndoe@example.com',
          password: '123456',
        }),
      // Verificando se lança o erro de credenciais inválidas
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  test('should not be able to authenticate with wrong password', async () => {
    // Criando um usuário no repositório simulado
    await orgsRepository.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      cep: '12345-678',
      password_hash: await hash('password', 6),
      phone: '1234567890',
      address: '123 Main St',
      city: 'Anytown',
      state: 'Anystate',
    })

    // Executando o caso de uso de autenticação com uma senha incorreta
    await expect(
      () =>
        sut.execute({
          email: 'john.doe@example.com',
          password: '1234567',
        }),
      // Verificando se lança o erro de credenciais inválidas
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })
})
