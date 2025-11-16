import { createServer, Model, Response } from 'miragejs'

export function makeServer({ environment = 'development' } = {}) {
  let server = createServer({
    environment,

    models: {
      user: Model,
      product: Model,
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

      // Produtos de exemplo
      server.create('product', {
        id: '1',
        nome: 'Cupcake de Morango',
        preco: 9.90,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '2',
        nome: 'Cupcake de Chocolate',
        preco: 8.50,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '3',
        nome: 'Cupcake de Baunilha',
        preco: 7.99,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '4',
        nome: 'Cupcake de Limão',
        preco: 8.00,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '5',
        nome: 'Cupcake de Mirtilo',
        preco: 9.50,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '6',
        nome: 'Cupcake de Coco',
        preco: 8.30,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '7',
        nome: 'Cupcake Red Velvet',
        preco: 10.00,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '8',
        nome: 'Cupcake de Cenoura',
        preco: 7.70,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '9',
        nome: 'Cupcake de Amendoim',
        preco: 9.20,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
      })
      server.create('product', {
        id: '10',
        nome: 'Cupcake de Caramelo Salgado',
        preco: 10.50,
        imagem: 'https://thumbs.dreamstime.com/b/ilustra%C3%A7%C3%A3o-de-cupcake-belo-desenho-animado-baunilha-e-cereja-do-vetor-esbo%C3%A7ada-266042392.jpg?w=768',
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
          return new Response(401, {}, { message: 'Credenciais inválidas' })
        }

        // Login bem-sucedido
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

      // Mock do endpoint de registro
      this.post('/auth/register', (schema, request) => {
        try {
          const { nome, sobrenome, email, senha } = JSON.parse(request.requestBody)

          if (!nome || !sobrenome || !email || !senha) {
            return new Response(400, {}, { message: 'Dados inválidos' })
          }

          // Verificar se o email já existe
          const existingUser = schema.users.findBy({ email })
          if (existingUser) {
            return new Response(400, {}, { message: 'Email já cadastrado' })
          }

          // Criar novo usuário
          const newUser = schema.users.create({
            nome,
            sobrenome,
            email,
            senha,
            token: `mock-jwt-token-${Date.now()}`,
          })

          return {
            user: {
              id: newUser.id,
              nome: newUser.nome,
              sobrenome: newUser.sobrenome,
              email: newUser.email,
            },
            token: newUser.token,
            message: 'Usuário cadastrado com sucesso',
          }
        } catch (error) {
          return new Response(500, {}, { message: 'Erro ao cadastrar usuário' })
        }
      })

      // Mock do endpoint de produtos
      this.get('/products', (schema) => {
        const products = schema.products.all()
        return {
          products: products.models.map((product) => ({
            id: parseInt(product.id),
            nome: product.nome,
            preco: product.preco,
            imagem: product.imagem,
          })),
        }
      })

      // Mock do endpoint de detalhe de produto
      this.get('/products/:id/details', (schema, request) => {
        const id = request.params.id
        const product = schema.products.find(id)

        if (!product) {
          return new Response(404, {}, { message: 'Produto não encontrado' })
        }

        return {
          product: {
            id: parseInt(product.id),
            nome: product.nome,
            preco: product.preco,
            imagem: product.imagem,
          },
        }
      })

      // Mock do endpoint de criação de pedido
      this.post('/order', (schema, request) => {
        const { items } = JSON.parse(request.requestBody)
        const products = []
        let total = 0

        items.forEach((item) => {
          const product = schema.products.find(item.productId.toString())
          if (product) {
            const itemTotal = product.preco * item.quantity
            total += itemTotal
            products.push({
              nome: product.nome,
              id: parseInt(product.id),
              imagem: product.imagem,
              preço: product.preco,
              quantidade: item.quantity,
            })
          }
        })

        return {
          id: Date.now().toString(),
          products,
          total: parseFloat(total.toFixed(2)),
          totalcomimposto: parseFloat((total * 1.1).toFixed(2)),
        }
      })
    },
  })

  return server
}

