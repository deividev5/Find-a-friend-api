import { Prisma } from '@prisma/client'

export class InMemoryOrgsRepository {
  public orgs: Prisma.OrgCreateInput[] = []

  async create(data: Prisma.OrgCreateInput) {
    this.orgs.push(data)
  }
}
