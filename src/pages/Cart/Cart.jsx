import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCart, updateCartItem, removeFromCart } from '../../services/cartService'
import './Cart.css'

function Cart() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await getCart()
      
      if (response.data && Array.isArray(response.data) && response.data.length > 0) {
        const mappedItems = response.data.map((item) => ({
          id: item.id,
          productId: item.productId || item.product_id,
          nome: item.nome || item.name || item.product?.nome || item.product?.name || 'Cupcake',
          preco: item.preco || item.price || item.product?.preco || item.product?.price || 0,
          imagem: item.imagem || item.image || item.product?.imagem || item.product?.image || 'https://via.placeholder.com/200x200?text=Cupcake',
          quantidade: item.quantidade || item.quantity || 1,
        }))
        setCartItems(mappedItems)
      } else {
        // Dados mockados baseados na imagem
        const mockCartItems = [
          {
            id: 1,
            productId: 1,
            nome: 'Cupcake de Morango',
            preco: 10.00,
            imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Morango',
            quantidade: 1,
          },
          {
            id: 2,
            productId: 2,
            nome: 'Cupcake de Chocolate',
            preco: 12.00,
            imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Chocolate',
            quantidade: 1,
          },
          {
            id: 3,
            productId: 3,
            nome: 'Cupcake de Baunilha',
            preco: 8.00,
            imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Baunilha',
            quantidade: 1,
          },
        ]
        setCartItems(mockCartItems)
      }
    } catch (err) {
      console.error('Erro ao carregar carrinho:', err)
      setError('Erro ao carregar carrinho. Tente novamente.')
      
      // Dados mockados em caso de erro
      const mockCartItems = [
        {
          id: 1,
          productId: 1,
          nome: 'Cupcake de Morango',
          preco: 10.00,
          imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Morango',
          quantidade: 1,
        },
        {
          id: 2,
          productId: 2,
          nome: 'Cupcake de Chocolate',
          preco: 12.00,
          imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Chocolate',
          quantidade: 1,
        },
        {
          id: 3,
          productId: 3,
          nome: 'Cupcake de Baunilha',
          preco: 8.00,
          imagem: 'https://via.placeholder.com/200x200?text=Cupcake+Baunilha',
          quantidade: 1,
        },
      ]
      setCartItems(mockCartItems)
    } finally {
      setLoading(false)
    }
  }

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      return
    }

    setLoading(true)
    setError('')

    try {
      await updateCartItem(itemId, newQuantity)
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === itemId ? { ...item, quantidade: newQuantity } : item
        )
      )
    } catch (err) {
      console.error('Erro ao atualizar quantidade:', err)
      setError('Erro ao atualizar quantidade. Tente novamente.')
      // Atualizar localmente mesmo em caso de erro
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === itemId ? { ...item, quantidade: newQuantity } : item
        )
      )
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveItem = async (itemId) => {
    setLoading(true)
    setError('')

    try {
      await removeFromCart(itemId)
      setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId))
    } catch (err) {
      console.error('Erro ao remover item:', err)
      setError('Erro ao remover item. Tente novamente.')
      // Remover localmente mesmo em caso de erro
      setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId))
    } finally {
      setLoading(false)
    }
  }

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.preco * item.quantidade, 0)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  return (
    <div className="cart-container">
      <div className="cart-card">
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
        <h1 className="cart-title">
          <span>Carrinho de</span>
          <span>Compras</span>
        </h1>

        {loading && cartItems.length === 0 && (
          <div className="loading-message">Carregando carrinho...</div>
        )}

        {error && <div className="message error">{error}</div>}

        {!loading && cartItems.length === 0 && !error && (
          <div className="empty-cart">
            <p>Seu carrinho está vazio.</p>
            <Link to="/products" className="cart-link">
              Ver produtos
            </Link>
          </div>
        )}

        {cartItems.length > 0 && (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <img src={item.imagem} alt={item.nome} />
                  </div>
                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.nome}</h3>
                    <div className="cart-item-controls">
                      <button
                        className="quantity-button"
                        onClick={() => handleQuantityChange(item.id, item.quantidade - 1)}
                        disabled={loading || item.quantidade <= 1}
                      >
                        -
                      </button>
                      <span className="quantity-value">{item.quantidade}</span>
                      <button
                        className="quantity-button"
                        onClick={() => handleQuantityChange(item.id, item.quantidade + 1)}
                        disabled={loading}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-price">
                    {formatPrice(item.preco * item.quantidade)}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <span className="total-label">Total</span>
              <span className="total-value">{formatPrice(calculateTotal())}</span>
            </div>

            <button
              className="cart-button"
              disabled={loading}
              onClick={() => {
                navigate('/order-summary')
              }}
            >
              Finalizar Compra
            </button>
          </>
        )}

        <Link to="/products" className="cart-link">
          Continuar comprando
        </Link>
      </div>
    </div>
  )
}

export default Cart

