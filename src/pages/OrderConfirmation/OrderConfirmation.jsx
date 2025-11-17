import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './OrderConfirmation.css'

function OrderConfirmation() {
  const location = useLocation()
  const navigate = useNavigate()
  const [orderData, setOrderData] = useState(null)

  useEffect(() => {
    // Recebe os dados do pedido via location.state ou pode buscar do serviço
    if (location.state?.order) {
      setOrderData(location.state.order)
    } else {
      // Se não houver dados, redireciona para produtos
      navigate('/products')
    }
  }, [location.state, navigate])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  if (!orderData) {
    return (
      <div className="order-confirmation-container">
        <div className="order-confirmation-card">
          <div className="loading-message">Carregando...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="order-confirmation-container">
      <div className="order-confirmation-card">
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

        <h1 className="order-confirmation-title">Confirmação do Pedido</h1>
        
        {orderData.orderNumber && (
          <p className="order-number">
            Pedido nº {String(orderData.orderNumber).padStart(6, '0')}
          </p>
        )}

        <div className="order-items-list">
          {orderData.items && orderData.items.map((item, index) => (
            <div key={index} className="order-item-card">
              <div className="order-item-icon">
                {item.imagem ? (
                  <img src={item.imagem} alt={item.nome} />
                ) : (
                  <div className="cupcake-icon-placeholder">
                    🧁
                  </div>
                )}
              </div>
              <div className="order-item-details">
                <div className="order-item-name">{item.nome || item.name}</div>
                <div className="order-item-quantity">{item.quantidade || item.quantity}x</div>
              </div>
              <div className="order-item-price">
                {formatPrice(
                  (Number(item.preco || item.preço || item.price) || 0) * 
                  (Number(item.quantidade || item.quantity) || 0)
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="payment-info-message">
          <p>
          Em breve você receberá no e-mail cadastrado todas as informações necessárias para concluir o pagamento do seu pedido.
          </p>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation

