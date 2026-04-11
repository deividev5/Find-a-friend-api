import { OrgsRepository } from '@/repositories/orgs-repository.ts'
import { hash } from 'bcryptjs'
import { UserAlreadyExistsError } from './errors/user-already-exists-error.ts'
import { Org } from '@prisma/client'

// Interface para definir os dados necessários para o registro de um usuário
interface RegisterUseCaseRequest {
  name: string
  email: string
  cep: string
  password: string
  phone: string
  address: string
  city: string
  state: string
}

// Interface para definir a resposta do caso de uso de registro de um usuário
interface RegisterUseCaseResponse {
  org: Org
}

// Classe que representa o caso de uso de registro de um usuário
export class RegisterUseCase {
  // O construtor recebe uma instância do repositório de organizações, que será usada para criar um novo usuário
  constructor(private orgsRepository: OrgsRepository) {}

  // O método execute é responsável por realizar o processo de registro de um usuário
  async execute({
    name,
    email,
    cep,
    password,
    phone,
    address,
    city,
    state,
  }: RegisterUseCaseRequest): Promise<RegisterUseCaseResponse> {
    // Hash da senha do usuário com um custo 6
    const passwordHash = await hash(password, 6)

    // Vrifica se já existe um usuário com o mesmo e-mail no banco de dados
    const userWithSameEmail = await this.orgsRepository.findByEmail(email)

    // Se já existir um usuário com o mesmo e-mail, lançamos um erro
    if (userWithSameEmail) {
      throw new UserAlreadyExistsError()
    }

    // Mas se tudo estiver correto, criamos um novo usuáro no banco de dados
    const org = await this.orgsRepository.create({
      name,
      email,
      password_hash: passwordHash,
      cep,
      phone,
      address,
      city,
      state,
    })

    // E retornamos o usuário criado
    return { org }
  }
}
