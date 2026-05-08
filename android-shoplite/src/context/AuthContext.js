import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

function normalizeCart(cartResponse) {
  return {
    carritoId: cartResponse?.carritoId ?? cartResponse?.CarritoId ?? null,
    detalles: cartResponse?.detalles ?? cartResponse?.Detalles ?? [],
    total: Number(cartResponse?.total ?? cartResponse?.Total ?? 0),
  };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [rol, setRol] = useState(null);
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [loadingSession, setLoadingSession] = useState(true);

  const loadCart = async () => {
    const currentToken = await AsyncStorage.getItem('token');
    if (!currentToken) {
      setCartItems([]);
      setCartTotal(0);
      return;
    }

    const response = await api.get('/carrito');
    const cart = normalizeCart(response.data);
    setCartItems(cart.detalles);
    setCartTotal(cart.total);
  };

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const savedToken = await AsyncStorage.getItem('token');
        const savedRol = await AsyncStorage.getItem('rol');
        const savedUser = await AsyncStorage.getItem('user');

        setToken(savedToken);
        setRol(savedRol);
        setUser(savedUser ? JSON.parse(savedUser) : null);

        if (savedToken) {
          await loadCart();
        }
      } finally {
        setLoadingSession(false);
      }
    };

    restoreSession();
  }, []);

  const login = async ({ email, password }) => {
    const response = await api.post('/auth/login', { email, password });
    const authData = response.data;

    await AsyncStorage.setItem('token', authData.token);
    await AsyncStorage.setItem('rol', authData.rol);
    await AsyncStorage.setItem('user', JSON.stringify(authData));
    setToken(authData.token);
    setRol(authData.rol);
    setUser(authData);
    await loadCart();
    return authData;
  };

  const register = async (formData) => {
    await api.post('/auth/register', formData);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('rol');
    await AsyncStorage.removeItem('user');
    setToken(null);
    setRol(null);
    setUser(null);
    setCartItems([]);
    setCartTotal(0);
  };

  const addToCart = async (product, cantidad = 1) => {
    const response = await api.post('/carrito/agregar', {
      productoId: product.id,
      cantidad,
    });
    const cart = normalizeCart(response.data);
    setCartItems(cart.detalles);
    setCartTotal(cart.total);
    const addedItem = cart.detalles.find((item) => Number(item.productoId) === Number(product.id));
    return {
      item: addedItem,
      quantity: Number(addedItem?.cantidad ?? cantidad),
    };
  };

  const removeFromCart = async (detalleId) => {
    const response = await api.delete(`/carrito/detalle/${detalleId}`);
    const cart = normalizeCart(response.data);
    setCartItems(cart.detalles);
    setCartTotal(cart.total);
  };

  const createOrder = async ({ direccionEnvio, telefonoContacto }) => {
    const response = await api.post('/pedidos/crear', { direccionEnvio, telefonoContacto });
    setCartItems([]);
    setCartTotal(0);
    return response.data;
  };

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      loadingSession,
      login,
      register,
      logout,
      rol,
      isAdmin: rol === 'Admin',
      token,
      user,
      cartItems,
      cartTotal,
      cartCount: cartItems.reduce((sum, item) => sum + Number(item.cantidad ?? item.Cantidad ?? 1), 0),
      loadCart,
      addToCart,
      removeFromCart,
      createOrder,
    }),
    [cartItems, cartTotal, loadingSession, rol, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
