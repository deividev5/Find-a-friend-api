import { prisma } from '@/lib/prisma.ts'
import { Prisma } from '@prisma/client'

// Classe que representa o repositório de organizações usando Prisma
export class PrismaOrgsRepository {
  // O método create é responsável por criar uma nova organização no banco de dados usando Prisma
  async create(data: Prisma.OrgCreateInput) {
    const orgs = await prisma.org.create({
      data,
    })

    return orgs
  }

  async findByEmail(email: string) {
    const org = await prisma.org.findUnique({
      where: {
        email,
      },
    })

    return org
  }
}
