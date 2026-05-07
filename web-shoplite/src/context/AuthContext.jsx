import { createContext, useContext, useMemo, useState } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [rol, setRol] = useState(() => localStorage.getItem('rol'))
  
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const login = (email) => {
    // Lógica dinámica para pruebas locales (mock)
    const assignedRole = email.includes('admin') ? 'Admin' : 'Cliente';
    const mockToken = 'token-demo-123';
    
    localStorage.setItem('token', mockToken)
    localStorage.setItem('rol', assignedRole)
    setToken(mockToken)
    setRol(assignedRole)
    setShowLoginModal(false)
    return assignedRole; // Retornar rol para manejo de redirección
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('rol')
    setToken(null)
    setRol(null)
    setCartItems([])
    setIsCartOpen(false)
  }

  const addToCart = (product) => {
    if (!token) {
      setShowLoginModal(true)
      return
    }
    setCartItems(prev => [...prev, product])
  }

  const emptyCart = () => {
    setCartItems([])
  }

  const removeFromCart = (indexToRemove) => {
    setCartItems(prev => prev.filter((_, index) => index !== indexToRemove))
  }

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      login,
      logout,
      rol,
      token,
      showLoginModal,
      setShowLoginModal,
      showRegisterModal,
      setShowRegisterModal,
      cartItems,
      cartCount: cartItems.length,
      addToCart,
      removeFromCart,
      emptyCart,
      isCartOpen,
      setIsCartOpen
    }),
    [rol, token, showLoginModal, showRegisterModal, cartItems, isCartOpen],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
