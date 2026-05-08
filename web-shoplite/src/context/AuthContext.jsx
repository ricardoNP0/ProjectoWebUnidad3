import { useCallback, useEffect, useMemo, useState } from 'react'
import api from '../services/api.js'
import { AuthContext } from './auth.js'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [rol, setRol] = useState(() => localStorage.getItem('rol'))
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)

  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const normalizeCart = useCallback((cartResponse) => {
    return cartResponse?.detalles ?? cartResponse?.Detalles ?? []
  }, [])

  const loadCart = useCallback(async () => {
    if (!localStorage.getItem('token')) return
    const response = await api.get('/carrito')
    setCartItems(normalizeCart(response.data))
  }, [normalizeCart])

  const login = useCallback(async ({ email, password }) => {
    const response = await api.post('/auth/login', { email, password })
    const authData = response.data

    localStorage.setItem('token', authData.token)
    localStorage.setItem('rol', authData.rol)
    localStorage.setItem('user', JSON.stringify(authData))
    setToken(authData.token)
    setRol(authData.rol)
    setUser(authData)
    setShowLoginModal(false)
    await loadCart()
    return authData.rol
  }, [loadCart])

  const register = useCallback(async (formData) => {
    await api.post('/auth/register', formData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('rol')
    localStorage.removeItem('user')
    setToken(null)
    setRol(null)
    setUser(null)
    setCartItems([])
    setIsCartOpen(false)
  }, [])

  const addToCart = useCallback(async (product) => {
    if (!token) {
      setShowLoginModal(true)
      return null
    }

    const response = await api.post('/carrito/agregar', {
      productoId: product.id,
      cantidad: 1
    })
    const nextItems = normalizeCart(response.data)
    setCartItems(nextItems)
    const addedItem = nextItems.find((item) => Number(item.productoId) === Number(product.id))
    return {
      item: addedItem,
      quantity: Number(addedItem?.cantidad ?? 1),
      cartItems: nextItems
    }
  }, [normalizeCart, token])

  const emptyCart = useCallback(async () => {
    if (token) {
      await api.delete('/carrito/vaciar')
    }
    setCartItems([])
  }, [token])

  const removeFromCart = useCallback(async (detalleId) => {
    const response = await api.delete(`/carrito/detalle/${detalleId}`)
    setCartItems(normalizeCart(response.data))
  }, [normalizeCart])

  const createOrder = useCallback(async ({ direccionEnvio, telefonoContacto }) => {
    const response = await api.post('/pedidos/crear', {
      direccionEnvio,
      telefonoContacto
    })
    setCartItems([])
    return response.data
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.body.classList.toggle('theme-dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    if (!token) {
      return
    }

    let isActive = true

    const refreshCart = async () => {
      try {
        const response = await api.get('/carrito')
        if (isActive) {
          setCartItems(normalizeCart(response.data))
        }
      } catch {
        if (isActive) {
          setCartItems([])
        }
      }
    }

    refreshCart()

    return () => {
      isActive = false
    }
  }, [normalizeCart, token])

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
      user,
      rol,
      token,
      showLoginModal,
      setShowLoginModal,
      showRegisterModal,
      setShowRegisterModal,
      cartItems,
      cartCount: cartItems.reduce((sum, item) => sum + Number(item.cantidad ?? 1), 0),
      addToCart,
      removeFromCart,
      emptyCart,
      loadCart,
      createOrder,
      theme,
      toggleTheme,
      isCartOpen,
      setIsCartOpen
    }),
    [
      rol,
      token,
      user,
      showLoginModal,
      showRegisterModal,
      cartItems,
      addToCart,
      removeFromCart,
      emptyCart,
      loadCart,
      createOrder,
      theme,
      toggleTheme,
      isCartOpen,
      login,
      register,
      logout,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
