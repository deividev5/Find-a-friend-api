import { Prisma, Org } from '@prisma/client'

// Interface que define os métodos que um repositório de organizações deve implementar
export interface OrgsRepository {
  findByEmail(email: string): Promise<Org | null>
  create(data: Prisma.OrgCreateInput): Promise<Org>
}
