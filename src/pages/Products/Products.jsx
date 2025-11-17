import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAllProducts } from '../../services/productService'
import { addItemToCart, getCartItemCount } from '../../utils/cartStorage'
import './Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cartItemCount, setCartItemCount] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    loadProducts()
    loadCartCount()

    // Atualiza o contador quando a página recebe foco (ex: ao voltar do carrinho)
    const handleFocus = () => {
      loadCartCount()
    }

    // Atualiza o contador quando o localStorage é modificado (ex: em outra aba)
    const handleStorageChange = (e) => {
      if (e.key === 'cupcake_cart' || !e.key) {
        loadCartCount()
      }
    }

    window.addEventListener('focus', handleFocus)
    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('focus', handleFocus)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const loadProducts = async () => {
    setLoading(true)
    setError('')
    
    try {
      const response = await getAllProducts()
      
      // O endpoint retorna { products: [...] }
      if (response.data && response.data.products && Array.isArray(response.data.products) && response.data.products.length > 0) {
        const mappedProducts = response.data.products.map((item) => ({
          id: item.id,
          nome: item.nome || item.name || item.title || 'Cupcake',
          preco: item.preco || item.price || item.valor || 0,
          imagem: item.imagem || item.image || item.img || 'https://via.placeholder.com/200x200?text=Cupcake',
        }))
        setProducts(mappedProducts)
      } else {
        setError('Nenhum produto encontrado.')
      }
    } catch (err) {
      console.error('Erro ao carregar produtos:', err)
      setError('Erro ao carregar produtos. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const loadCartCount = () => {
    const count = getCartItemCount()
    setCartItemCount(count)
  }

  const handleAddToCart = (product) => {
    // Verificar se o usuário está logado
    const token = localStorage.getItem('auth_token')
    
    if (!token) {
      alert('Você precisa estar logado para adicionar itens ao carrinho.\n\nPor favor, faça login para continuar.')
      navigate('/login')
      return
    }

    try {
      addItemToCart(product, 1)
      alert(`${product.nome} adicionado ao carrinho!`)
      // Atualiza o contador após adicionar o item
      loadCartCount()
    } catch (err) {
      console.error('Erro ao adicionar ao carrinho:', err)
      alert('Erro ao adicionar produto ao carrinho. Tente novamente.')
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  return (
    <div className="products-container">
      <div className="products-content">
        <div className="products-header">
          <h1 className="products-title">Vitrine de Cupcakes</h1>
          <div className="header-buttons">
            <button 
              className="login-icon-button"
              onClick={() => navigate('/login')}
              aria-label="Fazer login"
            >
              <svg 
                className="login-icon" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" 
                  fill="currentColor"
                />
              </svg>
            </button>
            <button 
              className="cart-icon-button"
              onClick={() => navigate('/cart')}
              aria-label="Ir para o carrinho de compras"
            >
              <svg 
                className="cart-icon" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M7 18C5.9 18 5.01 18.9 5.01 20C5.01 21.1 5.9 22 7 22C8.1 22 9 21.1 9 20C9 18.9 8.1 18 7 18ZM1 2V4H3L6.6 11.59L5.25 14.04C5.09 14.32 5 14.65 5 15C5 16.1 5.9 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H16.55C17.3 13 17.96 12.59 18.3 11.97L21.88 5.48C22.25 4.82 21.77 4 21.01 4H6.21L5.27 2H1ZM17 18C15.9 18 15.01 18.9 15.01 20C15.01 21.1 15.9 22 17 22C18.1 22 19 21.1 19 20C19 18.9 18.1 18 17 18Z" 
                  fill="currentColor"
                />
              </svg>
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </button>
          </div>
        </div>
        
        {loading && (
          <div className="loading-message">Carregando produtos...</div>
        )}
        
        {error && <div className="message error">{error}</div>}
        
        {!loading && !error && (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/products/${product.id}`} className="product-link">
                  <div className="product-image-container">
                    <img 
                      src={product.imagem} 
                      alt={product.nome}
                      className="product-image"
                    />
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.nome}</h3>
                    <p className="product-price">{formatPrice(product.preco)}</p>
                  </div>
                </Link>
                <button
                  className="add-to-cart-button"
                  onClick={() => handleAddToCart(product)}
                >
                  Adicionar ao carrinho
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Products

