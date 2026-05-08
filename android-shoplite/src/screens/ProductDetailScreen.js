import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AppHeader from '../components/AppHeader';
import api from '../services/api';
import { button, buttonText, card, colors, outlineButton, outlineButtonText, page } from '../theme';
import { formatCurrency } from '../utils/formatters';

function buildAiDescription(product) {
  return `Descripción generada con IA: ${product.nombre} es una opción práctica dentro de ${product.categoria}. ${product.descripcion || ''} Su stock y precio lo hacen útil para compras rápidas desde ShopLite.`;
}

export default function ProductDetailScreen({ route, navigation }) {
  const auth = useAuth();
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await api.get(`/productos/${productId}`);
        setProduct(response.data);
      } catch {
        setMessage('Producto no encontrado');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  const aiDescription = useMemo(() => product ? buildAiDescription(product) : '', [product]);

  const handleAdd = async () => {
    setMessage('');
    try {
      const result = await auth.addToCart(product);
      Alert.alert('Producto agregado', `${product.nombre}\nCantidad en carrito: ${result?.quantity ?? 1}`);
    } catch (error) {
      setMessage(error.response?.data?.message || 'No se pudo agregar al carrito');
    }
  };

  if (loading) {
    return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator color={colors.dark} size="large" /></View>;
  }

  if (!product) {
    return <View style={{ flex: 1, padding: 20 }}><Text selectable style={{ color: colors.danger }}>{message}</Text></View>;
  }

  return (
    <ScrollView contentContainerStyle={page}>
      <AppHeader navigation={navigation} mode={auth.rol === 'Admin' ? 'admin' : 'user'} title="Producto" subtitle="Detalle del catálogo" />
      {product.imagenUrl ? <Image source={{ uri: product.imagenUrl }} style={{ backgroundColor: '#eef2f7', borderRadius: 8, height: 300, width: '100%' }} resizeMode="cover" /> : null}
      <View style={[card, { gap: 11, padding: 16 }]}>
        <Text style={{ color: colors.muted, fontWeight: '900' }}>{product.categoria}</Text>
        <Text style={{ color: colors.text, fontSize: 28, fontWeight: '900' }}>{product.nombre}</Text>
        <Text style={{ color: colors.muted, fontSize: 16 }}>{product.descripcion}</Text>
        <Text style={{ color: colors.text, fontSize: 30, fontWeight: '900' }}>{formatCurrency(product.precio)}</Text>
        <Text style={{ color: colors.muted }}>Stock disponible: {product.stock}</Text>
        <View style={{ backgroundColor: colors.surfaceSoft, borderColor: colors.border, borderRadius: 8, borderWidth: 1, gap: 6, padding: 12 }}>
          <Text style={{ color: colors.text, fontWeight: '900' }}>Descripción generada con IA</Text>
          <Text style={{ color: colors.muted }}>{aiDescription}</Text>
        </View>
        {message ? <Text selectable style={{ color: message.includes('agregado') ? colors.success : colors.danger, fontWeight: '800' }}>{message}</Text> : null}
        <Pressable onPress={handleAdd} style={button}>
          <Text style={buttonText}>Agregar al carrito</Text>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Cart')} style={outlineButton}>
          <Text style={outlineButtonText}>Ver carrito</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
