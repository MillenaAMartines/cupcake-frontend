import { createServer, Model } from 'miragejs'

export function makeServer({ environment = 'development' } = {}) {
  let server = createServer({
    environment,

    models: {
      user: Model,
    },

    seeds(server) {
      // Usuários de exemplo para teste
      server.create('user', {
        id: '1',
        email: 'usuario@example.com',
        senha: 'senha123',
        nome: 'Usuário Teste',
        token: 'mock-jwt-token-12345',
      })
    },

    routes() {
      this.namespace = 'api'

      // Mock do endpoint de login
      this.post('/auth/login', (schema, request) => {
        const { email, senha } = JSON.parse(request.requestBody)

        // Buscar usuário pelo email
        const user = schema.users.findBy({ email })

        if (!user || user.senha !== senha) {
          debugger
          return this.throw(401, { message: 'Credenciais inválidas' })
        }

        // Login bem-sucedido
        debugger
        return {
          user: {
            id: user.id,
            email: user.email,
            nome: user.nome,
          },
          token: user.token,
          message: 'Login realizado com sucesso',
        }
      })

      // Mock do endpoint de registro (opcional, caso queira usar)
      this.post('/auth/register', (schema, request) => {
        const attrs = JSON.parse(request.requestBody)
        const newUser = schema.users.create(attrs)

        return {
          user: {
            id: newUser.id,
            email: newUser.email,
            nome: newUser.nome,
          },
          token: 'mock-jwt-token-new-user',
          message: 'Usuário cadastrado com sucesso',
        }
      })
    },
  })

  return server
}

