import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { getCartFromStorage, clearCart } from '../../utils/cartStorage'
import { createOrder } from '../../services/orderService'
import './OrderSummary.css'

function OrderSummary() {
  const navigate = useNavigate()
  const location = useLocation()
  const [orderItems, setOrderItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const SHIPPING_FEE = 10.00

  useEffect(() => {
    if (location.state?.cartItems && location.state.cartItems.length > 0) {
      setOrderItems(location.state.cartItems)
    } else {
      loadCartItems()
    }
  }, [location.state])

  const loadCartItems = () => {
    setLoading(true)
    setError('')

    try {
      const cartItems = getCartFromStorage()
      
      if (cartItems && cartItems.length > 0) {
        setOrderItems(cartItems)
      } else {
        setError('Carrinho vazio. Adicione itens antes de finalizar o pedido.')
      }
    } catch (err) {
      console.error('Erro ao carregar itens do carrinho:', err)
      setError('Erro ao carregar itens do carrinho. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const calculateSubtotal = () => {
    return orderItems.reduce((total, item) => total + item.preco * item.quantidade, 0)
  }

  const calculateTotal = () => {
    return calculateSubtotal() + SHIPPING_FEE
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  const handleFinalizeOrder = async () => {
    if (orderItems.length === 0) {
      setError('Carrinho vazio. Adicione itens antes de finalizar o pedido.')
      return
    }

    setError('')
    setSuccess('')
    setLoading(true)

    let orderNumber = '000000'
    let orderResponse = null

    try {
      // Formatar dados no formato esperado pelo contrato
      const orderData = {
        items: orderItems.map(item => ({
          productId: item.productId,
          quantity: item.quantidade,
        })),
      }

      const response = await createOrder(orderData)
      console.log('Pedido criado com sucesso:', response.data)
      
      orderResponse = response.data
      
      // Obtém o número do pedido da resposta
      orderNumber = response.data?.id || 
                   response.data?.orderNumber || 
                   response.data?.order?.id || 
                   Date.now().toString().slice(-6)
      
      setSuccess('Pedido finalizado com sucesso!')
      
      try {
        clearCart()
      } catch (clearError) {
        console.error('Erro ao limpar carrinho:', clearError)
      }
    } catch (err) {
      console.error('Erro ao finalizar pedido:', err)
      setError(err.response?.data?.message || 'Erro ao finalizar pedido. Tente novamente.')
      // Mesmo em caso de erro, gera um número de pedido temporário
      orderNumber = Date.now().toString().slice(-6)
    } finally {
      setLoading(false)
    }

    // Se houve sucesso, redireciona para a página de confirmação
    if (orderResponse) {
      const confirmationData = {
        order: {
          orderNumber: orderNumber,
          items: (orderResponse.products || orderItems).map(item => ({
            nome: item.nome || item.name,
            name: item.nome || item.name,
            preco: Number(item.preco || item.preço || item.price) || 0,
            price: Number(item.preco || item.preço || item.price) || 0,
            quantidade: Number(item.quantidade || item.quantity) || 0,
            quantity: Number(item.quantidade || item.quantity) || 0,
            imagem: item.imagem || item.image,
            image: item.imagem || item.image,
          })),
          total: orderResponse.total,
          totalcomimposto: orderResponse.totalcomimposto,
        }
      }
      
      navigate('/order-confirmation', { state: confirmationData })
    }
  }

  return (
    <div className="order-summary-container">
      <div className="order-summary-card">
        <Link to="/cart" className="back-button">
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
        <h1 className="order-summary-title">
          <span>Resumo do</span>
          <span>Pedido</span>
        </h1>

        {loading && orderItems.length === 0 && (
          <div className="loading-message">Carregando pedido...</div>
        )}

        {error && <div className="message error">{error}</div>}
        {success && <div className="message success">{success}</div>}

        {!loading && orderItems.length > 0 && (
          <>
            <div className="order-items">
              {orderItems.map((item) => (
                <div key={item.id} className="order-item">
                  <div className="order-item-image">
                    <img src={item.imagem} alt={item.nome} />
                  </div>
                  <div className="order-item-info">
                    <h3 className="order-item-name">{item.nome}</h3>
                    <div className="order-item-quantity">
                      {item.quantidade}x
                    </div>
                  </div>
                  <div className="order-item-price">
                    {formatPrice(item.preco * item.quantidade)}
                  </div>
                </div>
              ))}
            </div>

            <div className="order-summary-totals">
              <div className="summary-row">
                <span className="summary-label">Total</span>
                <span className="summary-value">{formatPrice(calculateSubtotal())}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Frete</span>
                <span className="summary-value">{formatPrice(SHIPPING_FEE)}</span>
              </div>
              <div className="summary-row total-row">
                <span className="summary-label">Total com taxas</span>
                <span className="summary-value total-value">{formatPrice(calculateTotal())}</span>
              </div>
            </div>

            <button
              className="finalize-button"
              onClick={handleFinalizeOrder}
              disabled={loading}
            >
              {loading ? 'Finalizando...' : 'Finalizar Compra'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default OrderSummary

