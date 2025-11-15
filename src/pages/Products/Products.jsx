import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllProducts } from '../../services/productService'
import './Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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
        <h1 className="products-title">Vitrine de Cupcakes</h1>
        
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

