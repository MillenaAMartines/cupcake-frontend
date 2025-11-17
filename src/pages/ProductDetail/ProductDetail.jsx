import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getProductById } from '../../services/productService'
import { addItemToCart } from '../../utils/cartStorage'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await getProductById(id)
      
      const productData = response.data.product
      const mappedProduct = {
        id: productData.id,
        nome: productData.nome || productData.name || productData.title || 'Cupcake',
        preco: productData.preco || productData.price || productData.valor || 0,
        imagem: productData.imagem || productData.image || productData.img || 'https://via.placeholder.com/400x400?text=Cupcake',
        descricao: productData.descricao || productData.description || productData.desc || 'Delicioso cupcake artesanal.',
        ingredientes: productData.ingredientes || productData.ingredients || 'Massa feita com farinha de trigo, açúcar, manteiga, ovos, leite, essência, fermento em pó e sal.Cobertura preparada com manteiga sem sal, açúcar de confeiteiro e essência.Contém glúten, lactose e ovos. Ingredientes com carboidratos: farinha de trigo e açúcar.',
      }
      
      setProduct(mappedProduct)
    } catch (err) {
      console.error('Erro ao carregar produto:', err)
      setError('Erro ao carregar produto. Tente novamente.')
      setProduct(null)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    // Verificar se o usuário está logado
    const token = localStorage.getItem('auth_token')
    
    if (!token) {
      alert('Você precisa estar logado para adicionar itens ao carrinho.\n\nPor favor, faça login para continuar.')
      navigate('/login')
      return
    }

    try {
      addItemToCart(product, 1)
      setSuccess(`${product.nome} adicionado ao carrinho!`)
      setTimeout(() => {
        setSuccess('')
      }, 3000)
    } catch (err) {
      console.error('Erro ao adicionar ao carrinho:', err)
      setError('Erro ao adicionar produto ao carrinho. Tente novamente.')
      setTimeout(() => {
        setError('')
      }, 3000)
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  if (loading) {
    return (
      <div className="product-detail-container">
        <div className="product-detail-card">
          <div className="loading-message">Carregando produto...</div>
        </div>
      </div>
    )
  }

  if (error && !product) {
    return (
      <div className="product-detail-container">
        <div className="product-detail-card">
          <div className="message error">{error}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <Link to="/products" className="back-button">
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M15 18L9 12L15 6" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <h1 className="product-detail-title">
          <span>DETALHE DO</span>
          <span>CUPCAKE</span>
        </h1>

        {product && (
          <>
            <div className="product-image-wrapper">
              <img 
                src={product.imagem} 
                alt={product.nome}
                className="product-detail-image"
              />
            </div>

            <div className="product-detail-info">
              <h2 className="product-detail-name">{product.nome}</h2>
              <p className="product-detail-price">{formatPrice(product.preco)}</p>
              
              <p className="product-detail-description">{product.descricao}</p>
              
              <div className="product-ingredients">
                <strong>Ingredientes:</strong> {product.ingredientes}
              </div>

              {error && <div className="message error">{error}</div>}
              {success && <div className="message success">{success}</div>}

              <button 
                className="add-to-cart-button"
                onClick={handleAddToCart}
              >
                Adicionar ao Carrinho
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ProductDetail

