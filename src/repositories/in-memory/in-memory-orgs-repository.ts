import { Org, Prisma } from '@prisma/client'
import { OrgsRepository } from '../orgs-repository.ts'
import { randomUUID } from 'node:crypto'

export class InMemoryOrgsRepository implements OrgsRepository {
  // Armazenando as orgs em um array de memória
  public items: Org[] = []

  // O método create é responsável por criar um novo usuário no banco de dados
  async create(data: Prisma.OrgCreateInput) {
    // Criamos um novo usuário com os dados fornecidos e um ID gerado aleatoriamente
    const org = {
      id: randomUUID(),
      name: data.name,
      email: data.email,
      password_hash: data.password_hash,
      cep: data.cep,
      phone: data.phone,
      address: data.address,
      city: data.city,
      state: data.state,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Adicionamos o novo usuário à lista de usuários em memória
    this.items.push(org)

    // E retornamos o usuário criado
    return org
  }

  // O método findByEmail é responsável por encontrar um usuário no banco de dados pelo seu e-mail
  async findByEmail(email: string) {
    // Procuramos um usuário com o e-mail fornecido na lista de usuários em memória
    const org = this.items.find((item) => item.email === email)

    // Se não encontrarmos um usuário com o e-mail fornecido, retornamos null
    if (!org) {
      return null
    }

    // Se encontrarmos um usuário com o e-mail fornecido, retornamos o usuário encontrado
    return org
  }
}
