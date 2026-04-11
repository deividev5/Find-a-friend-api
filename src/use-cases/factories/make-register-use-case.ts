import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'
import { RegisterUseCase } from '../register.ts'

/// Factory para criar uma instância do caso de uso RegisterUseCase
export function makeRegisterUseCase() {
  const prismaOrgsRepository = new PrismaOrgsRepository()
  const registerUseCase = new RegisterUseCase(prismaOrgsRepository)

  return registerUseCase
}
