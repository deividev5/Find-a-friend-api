import { OrgsRepository } from '@/repositories/orgs-repository.ts'
import { Org } from '@prisma/client'
import { compare } from 'bcryptjs'
import { InvalidCredentialsError } from './errors/invalid-credentials-error.ts'

// interface para definir os dados de entrada do caso de uso de autenticação
interface AuthenticateUseCaseRequest {
  email: string
  password: string
}
// interface para definir os dados de saída do caso de uso de autenticação
interface AuthenticateUseCaseResponse {
  org: Org
}

export class AuthenticateUseCase {
  // Injeção de dependência do repositório de usuários
  constructor(private orgsRepository: OrgsRepository) {}

  // Método para executar a autenticação
  async execute({
    email,
    password,
    // Desestruturação dos dados de entrada
  }: AuthenticateUseCaseRequest): Promise<AuthenticateUseCaseResponse> {
    const org = await this.orgsRepository.findByEmail(email)

    // Verifica se a organização existe
    if (!org) {
      throw new InvalidCredentialsError()
    }

    // Compara a senha fornecida com a senha armazenada (hash)
    const passwordHash = await compare(password, org.password_hash)

    if (!passwordHash) {
      throw new InvalidCredentialsError()
    }

    return {
      org,
    }
  }
}
