import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../../services/authService'
import './Register.css'

function Register() {
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [sobrenome, setSobrenome] = useState('')
  const [email, setEmail] = useState('')
  const [emailConfirmacao, setEmailConfirmacao] = useState('')
  const [senha, setSenha] = useState('')
  const [senhaConfirmacao, setSenhaConfirmacao] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (email !== emailConfirmacao) {
      setError('Os e-mails não coincidem.')
      return
    }

    if (senha !== senhaConfirmacao) {
      setError('As senhas não coincidem.')
      return
    }

    if (senha.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.')
      return
    }

    setLoading(true)

    try {
      const userData = {
        nome,
        sobrenome,
        email,
        senha,
      }
      
      const response = await register(userData)
      console.log('Resposta do servidor:', response.data)
      setSuccess('Cadastro realizado com sucesso!')
      
      // Redirecionar para a tela de produtos após 1 segundo
      setTimeout(() => {
        navigate('/products')
      }, 1000)
    } catch (err) {
      console.error('Erro ao fazer cadastro:', err)
      setError(err.response?.data?.message || 'Erro ao fazer cadastro. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-container">
      <div className="register-card">
        <h1 className="register-title">
          <span>Vitrine de</span>
          <span>Cupcakes</span>
        </h1>
        
        <form onSubmit={handleSubmit} className="register-form">
          <div className="input-group">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              type="text"
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="sobrenome">Sobrenome</label>
            <input
              id="sobrenome"
              type="text"
              placeholder="Sobrenome"
              value={sobrenome}
              onChange={(e) => setSobrenome(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="emailConfirmacao">Confirmação do e-mail</label>
            <input
              id="emailConfirmacao"
              type="email"
              placeholder="Confirmação do e-mail"
              value={emailConfirmacao}
              onChange={(e) => setEmailConfirmacao(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label htmlFor="senhaConfirmacao">Confirmação da senha</label>
            <input
              id="senhaConfirmacao"
              type="password"
              placeholder="Confirmação da senha"
              value={senhaConfirmacao}
              onChange={(e) => setSenhaConfirmacao(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {error && <div className="message error">{error}</div>}
          {success && <div className="message success">{success}</div>}

          <button 
            type="submit" 
            className="register-button"
            disabled={loading}
          >
            {loading ? 'Cadastrando...' : 'Finalizar Cadastro'}
          </button>
        </form>

        <Link to="/login" className="login-link">Já tem uma conta? Entrar</Link>
      </div>
    </div>
  )
}

export default Register

