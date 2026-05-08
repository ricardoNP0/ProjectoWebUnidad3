import { useEffect, useMemo, useState } from 'react';
import { Image, ScrollView, Text, TextInput, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import api from '../services/api';
import { card, colors, input, page } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function AdminProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.get('/productos')
      .then((response) => setProducts(Array.isArray(response.data) ? response.data : []))
      .catch(() => setProducts([]));
  }, []);

  const filteredProducts = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const text = `${product.nombre} ${product.descripcion} ${product.categoria}`.toLowerCase();
      return !cleanQuery || text.includes(cleanQuery);
    });
  }, [products, query]);

  return (
    <ScrollView contentContainerStyle={page}>
      <AppHeader navigation={navigation} mode="admin" title="Productos" subtitle={`${products.length} productos activos`} />
      <TextInput placeholder="Buscar producto o categoría" value={query} onChangeText={setQuery} style={input} />
      {filteredProducts.map((product) => (
        <View key={product.id} style={[card, { alignItems: 'center', flexDirection: 'row', gap: 12, padding: 12 }]}>
          {product.imagenUrl ? <Image source={{ uri: product.imagenUrl }} style={{ borderRadius: 8, height: 72, width: 72 }} /> : null}
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={{ color: colors.text, fontSize: 17, fontWeight: '900' }}>{product.nombre}</Text>
            <Text style={{ color: colors.muted }}>{product.categoria}</Text>
            <Text style={{ color: colors.text, fontWeight: '900' }}>{formatCurrency(product.precio)} · Stock: {product.stock}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
