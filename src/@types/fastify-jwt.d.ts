import '@fastify/jwt'

/* Extedendo a interface FastifyJWT para incluir o campo "org" com a propriedade "sub"
  do tipo string. Isso permite que o TypeScript reconheça essa estrutura ao usar o plugin de JWT do Fastify. */
declare module '@fastify/jwt' {
  export interface FastifyJWT {
    org: {
      sub: string
    }
  }
}
