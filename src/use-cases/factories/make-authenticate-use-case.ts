import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'
import { AuthenticateUseCase } from '../authenticte.ts'

/// Factory para criar uma instância do caso de uso AuthenticateUseCase
export function makeAuthenticateUseCase() {
  const prismaOrgsRepository = new PrismaOrgsRepository()
  const authenticateUseCase = new AuthenticateUseCase(prismaOrgsRepository)

  return authenticateUseCase
}
