const CART_STORAGE_KEY = 'cupcake_cart'

// Obter todos os itens do carrinho do localStorage
export const getCartFromStorage = () => {
  try {
    const cartData = localStorage.getItem(CART_STORAGE_KEY)
    return cartData ? JSON.parse(cartData) : []
  } catch (error) {
    console.error('Erro ao ler carrinho do localStorage:', error)
    return []
  }
}

// Salvar carrinho no localStorage
export const saveCartToStorage = (cartItems) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  } catch (error) {
    console.error('Erro ao salvar carrinho no localStorage:', error)
  }
}

// Adicionar item ao carrinho
export const addItemToCart = (product, quantity = 1) => {
  const cartItems = getCartFromStorage()
  
  // Verificar se o produto já existe no carrinho
  const existingItemIndex = cartItems.findIndex(
    (item) => item.productId === product.id
  )

  if (existingItemIndex >= 0) {
    // Se já existe, incrementar a quantidade
    cartItems[existingItemIndex].quantidade += quantity
  } else {
    // Se não existe, adicionar novo item
    const newItem = {
      id: Date.now(), // ID único baseado em timestamp
      productId: product.id,
      nome: product.nome,
      preco: product.preco,
      imagem: product.imagem,
      quantidade: quantity,
    }
    cartItems.push(newItem)
  }

  saveCartToStorage(cartItems)
  return cartItems
}

// Atualizar quantidade de um item
export const updateCartItemQuantity = (itemId, quantity) => {
  const cartItems = getCartFromStorage()
  const itemIndex = cartItems.findIndex((item) => item.id === itemId)

  if (itemIndex >= 0) {
    if (quantity <= 0) {
      // Se quantidade for 0 ou menor, remover o item
      cartItems.splice(itemIndex, 1)
    } else {
      cartItems[itemIndex].quantidade = quantity
    }
    saveCartToStorage(cartItems)
  }

  return cartItems
}

// Remover item do carrinho
export const removeCartItem = (itemId) => {
  const cartItems = getCartFromStorage()
  const filteredItems = cartItems.filter((item) => item.id !== itemId)
  saveCartToStorage(filteredItems)
  return filteredItems
}

// Limpar carrinho
export const clearCart = () => {
  localStorage.removeItem(CART_STORAGE_KEY)
}

// Obter contador total de itens no carrinho
export const getCartItemCount = () => {
  const cartItems = getCartFromStorage()
  return cartItems.reduce((total, item) => total + item.quantidade, 0)
}

