import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAllProducts } from '../../services/productService'
import './Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    setLoading(true)
    setError('')
    
    try {
      const response = await getAllProducts()
      
      if (response.data && Array.isArray(response.data) && response.data.length > 0) {
        const mappedProducts = response.data.map((item) => ({
          id: item.id,
          nome: item.nome || item.name || item.title || 'Cupcake',
          preco: item.preco || item.price || item.valor || 0,
          imagem: item.imagem || item.image || item.img || 'https://via.placeholder.com/200x200?text=Cupcake',
        }))
        setProducts(mappedProducts)
      } else {
        const mockProducts = [
          {
            id: 1,
            nome: 'Cupcake de Morango',
            preco: 9.90,
            imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Morango',
          },
          {
            id: 2,
            nome: 'Cupcake de Chocolate',
            preco: 8.50,
            imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Chocolate',
          },
          {
            id: 3,
            nome: 'Cupcake de Baunilha',
            preco: 7.90,
            imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Baunilha',
          },
          {
            id: 4,
            nome: 'Cupcake de Framboesa',
            preco: 10.90,
            imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Framboesa',
          },
        ]
        setProducts(mockProducts)
      }
    } catch (err) {
      console.error('Erro ao carregar produtos:', err)
      setError('Erro ao carregar produtos. Tente novamente.')
      
      const mockProducts = [
        {
          id: 1,
          nome: 'Cupcake de Morango',
          preco: 9.90,
          imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Morango',
        },
        {
          id: 2,
          nome: 'Cupcake de Chocolate',
          preco: 8.50,
          imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Chocolate',
        },
        {
          id: 3,
          nome: 'Cupcake de Baunilha',
          preco: 7.90,
          imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Baunilha',
        },
        {
          id: 4,
          nome: 'Cupcake de Framboesa',
          preco: 10.90,
          imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Framboesa',
        },
      ]
      setProducts(mockProducts)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product) => {
    console.log('Adicionar ao carrinho:', product)
    alert(`${product.nome} adicionado ao carrinho!`)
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
          </button>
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

