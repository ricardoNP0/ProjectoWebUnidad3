import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import api from '../services/api';
import { card, colors, input, page } from '../theme';

export default function AdminCategoriesScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.get('/categorias')
      .then((response) => setCategories(Array.isArray(response.data) ? response.data : []))
      .catch(() => setCategories([]));
  }, []);

  const filteredCategories = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return categories.filter((category) => {
      const text = `${category.nombre} ${category.descripcion}`.toLowerCase();
      return !cleanQuery || text.includes(cleanQuery);
    });
  }, [categories, query]);

  return (
    <ScrollView contentContainerStyle={page}>
      <AppHeader navigation={navigation} mode="admin" title="Categorías" subtitle={`${categories.length} secciones del catálogo`} />
      <TextInput placeholder="Buscar categoría" value={query} onChangeText={setQuery} style={input} />
      {filteredCategories.map((category) => (
        <View key={category.id} style={[card, { gap: 6, padding: 16 }]}>
          <Text style={{ color: colors.text, fontSize: 19, fontWeight: '900' }}>{category.nombre}</Text>
          <Text style={{ color: colors.muted }}>{category.descripcion || 'Sin descripción'}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
