import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, RefreshControl, ScrollView, Text, TextInput, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { button, buttonText, colors, input, outlineButton, outlineButtonText, page } from '../theme';

export default function HomeScreen({ navigation, route }) {
  const auth = useAuth();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (auth.rol === 'Admin' && !route.params?.allowAdmin) {
      navigation.replace('AdminDashboard');
    }
  }, [auth.rol, navigation, route.params?.allowAdmin]);

  const loadProducts = useCallback(async () => {
    setMessage('');
    try {
      const response = await api.get('/productos');
      setProducts(response.data);
    } catch {
      setMessage('No se pudo cargar el catálogo');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const filteredProducts = products.filter((product) => {
    const text = `${product.nombre} ${product.descripcion} ${product.categoria}`.toLowerCase();
    return text.includes(query.trim().toLowerCase());
  });

  const handleAdd = async (product) => {
    setMessage('');
    try {
      const result = await auth.addToCart(product);
      Alert.alert('Producto agregado', `${product.nombre}\nCantidad en carrito: ${result?.quantity ?? 1}`);
    } catch (error) {
      setMessage(error.response?.data?.message || 'No se pudo agregar al carrito');
    }
  };

  return (
    <ScrollView
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadProducts} />}
      contentContainerStyle={page}
      keyboardShouldPersistTaps="handled"
    >
      <AppHeader
        navigation={navigation}
        mode={auth.rol === 'Admin' ? 'admin' : 'user'}
        title="ShopLite"
        subtitle={auth.rol === 'Admin' ? 'Vista de tienda' : 'Tienda en línea'}
      />
      <View style={{ backgroundColor: colors.dark, borderRadius: 8, gap: 12, padding: 18 }}>
        <Text style={{ color: colors.yellow, fontSize: 12, fontWeight: '900', textTransform: 'uppercase' }}>Catálogo ShopLite</Text>
        <Text style={{ color: '#ffffff', fontSize: 30, fontWeight: '900' }}>Compra rápida para tecnología, gaming y accesorios</Text>
        <Text style={{ color: '#c7d0dc', fontSize: 15 }}>Hola, {auth.user?.nombre || 'Usuario'}. Explora productos, agrega al carrito y confirma tu pedido.</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Pressable onPress={() => navigation.navigate('Cart')} style={[button, { flex: 1, backgroundColor: colors.yellow }]}>
            <Text style={[buttonText, { color: colors.dark }]}>Carrito ({auth.cartCount})</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate('Orders')} style={[outlineButton, { borderColor: '#ffffff', flex: 1 }]}>
            <Text style={[outlineButtonText, { color: '#ffffff' }]}>Pedidos</Text>
          </Pressable>
        </View>
        <Pressable onPress={auth.logout} style={{ alignSelf: 'flex-start' }}>
          <Text style={{ color: '#ffffff', fontWeight: '800' }}>Cerrar sesión</Text>
        </Pressable>
      </View>

      <TextInput
        placeholder="Buscar productos, categorías o accesorios"
        value={query}
        onChangeText={setQuery}
        style={input}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: colors.text, fontSize: 22, fontWeight: '900' }}>Catálogo</Text>
        <Text style={{ color: colors.muted, fontWeight: '800' }}>{filteredProducts.length} disponibles</Text>
      </View>

      {message ? <Text selectable style={{ color: colors.danger, fontWeight: '800' }}>{message}</Text> : null}
      {loading ? <ActivityIndicator color={colors.dark} size="large" /> : null}

      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={() => handleAdd(product)}
          onPress={() => navigation.navigate('ProductDetail', { productId: product.id })}
        />
      ))}

      {!loading && filteredProducts.length === 0 ? (
        <Text selectable style={{ color: colors.muted, textAlign: 'center' }}>No encontramos productos.</Text>
      ) : null}
    </ScrollView>
  );
}
