import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../../services/productService'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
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
      
      const productData = response.data
      const mappedProduct = {
        id: productData.id,
        nome: productData.nome || productData.name || productData.title || 'Cupcake',
        preco: productData.preco || productData.price || productData.valor || 0,
        imagem: productData.imagem || productData.image || productData.img || 'https://via.placeholder.com/400x400?text=Cupcake',
        descricao: productData.descricao || productData.description || productData.desc || 'Delicioso cupcake artesanal.',
        ingredientes: productData.ingredientes || productData.ingredients || 'Ingredientes não informados.',
      }
      
      setProduct(mappedProduct)
    } catch (err) {
      console.error('Erro ao carregar produto:', err)
      setError('Erro ao carregar produto. Tente novamente.')
      
      const mockProduct = {
        id: id || 1,
        nome: 'Cupcake de Morango',
        preco: 9.90,
        imagem: 'https://via.placeholder.com/400x400?text=Cupcake+Morango',
        descricao: 'Delicioso cupcake com massa fofinha de baunilha, coberto com um creme suave de morango e decorado com fruta natural.',
        ingredientes: 'Farinha de trigo, açúcar, leite, essência de baunilha, ovos, morangos frescos, corante alimentício, fermento em pó e mel.',
      }
      setProduct(mockProduct)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    console.log('Adicionar ao carrinho:', product)
    setSuccess(`${product.nome} adicionado ao carrinho!`)
    setTimeout(() => {
      setSuccess('')
    }, 3000)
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

