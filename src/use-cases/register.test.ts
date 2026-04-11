import { expect, test, describe, beforeEach } from 'vitest'
import { RegisterUseCase } from './register.ts'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in-memory-orgs-repository.ts'
import { compare } from 'bcryptjs'
import { UserAlreadyExistsError } from './errors/user-already-exists-error.ts'

describe('Register Use Case', () => {
  // Variáveis para armazenar a instância do repositório de organizações e do caso de uso de registro
  let orgsRepository: InMemoryOrgsRepository
  let sut: RegisterUseCase

  /* O beforeEach é executado antes de cada teste, garantindo que tenhamos uma
    instância limpa do repositório e do caso de uso para cada teste */
  beforeEach(() => {
    orgsRepository = new InMemoryOrgsRepository()
    sut = new RegisterUseCase(orgsRepository)
  })
  test('should be able to register a new user', async () => {
    // Executamos o caso de uso de regitro para criar um novo usuário
    const { org } = await sut.execute({
      name: 'John Doe',
      email: 'john.doe@example.com',
      cep: '12345-678',
      password: 'password',
      phone: '1234567890',
      address: '123 Main St',
      city: 'Anytown',
      state: 'Anystate',
    })

    // Se o usuário for criando com sucesso ele deve possuir um ID
    expect(org.id).toEqual(expect.any(String))
  })

  test('should hash the password upon registration', async () => {
    // Executamos o caso de uso de regitro para criar um novo usuário
    const { org } = await sut.execute({
      name: 'John Doe',
      email: 'john.doe1@example.com',
      cep: '12345-678',
      password: 'password',
      phone: '1234567890',
      address: '123 Main St',
      city: 'Anytown',
      state: 'Anystate',
    })

    // Verificamo se a senha do usuário foi corretamnte hasheada
    const isPasswordCorrectlyHashed = await compare(
      'password',
      org.password_hash,
    )

    // Se a senha foi hasheada corretamente, o resultado tem que ser true
    expect(isPasswordCorrectlyHashed).toBe(true)
  })

  test('should not be able to register with same email twice', async () => {
    // Criamos um usuário com um email
    await sut.execute({
      name: 'John Doe',
      email: 'john.doe1@example.com',
      cep: '12345-678',
      password: 'password',
      phone: '1234567890',
      address: '123 Main St',
      city: 'Anytown',
      state: 'Anystate',
    })

    /* Criamos outro uuário com o mesmo email e esperamo um 
     erro de usuáro com o mesmo email já existente */
    await expect(() =>
      sut.execute({
        name: 'John Doe',
        email: 'john.doe1@example.com',
        cep: '12345-678',
        password: 'password',
        phone: '1234567890',
        address: '123 Main St',
        city: 'Anytown',
        state: 'Anystate',
      }),
    ).rejects.toBeInstanceOf(UserAlreadyExistsError)
  })
})
