import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from 'react-native';
import api from '../services/api';
import AppHeader from '../components/AppHeader';
import { useAuth } from '../context/AuthContext';
import { card, colors, page } from '../theme';
import { formatCurrency, formatDate, formatStatus } from '../utils/formatters';

export default function OrdersScreen({ navigation }) {
  const auth = useAuth();
  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await api.get('/pedidos/mis-pedidos');
        setOrders(response.data);
      } catch {
        setError('No se pudieron cargar los pedidos');
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  return (
    <ScrollView contentContainerStyle={page}>
      <AppHeader navigation={navigation} mode="user" title="Mis pedidos" subtitle={`Hola, ${auth.user?.nombre || 'Usuario'}`} />
      <View style={[card, { gap: 6, padding: 16 }]}>
        <Text style={{ color: colors.text, fontSize: 24, fontWeight: '900' }}>Mis pedidos</Text>
        <Text style={{ color: colors.muted }}>{orders.length} pedido{orders.length === 1 ? '' : 's'} registrado{orders.length === 1 ? '' : 's'}</Text>
      </View>

      {loading ? <ActivityIndicator color={colors.dark} size="large" /> : null}
      {error ? <Text selectable style={{ color: colors.danger, fontWeight: '800' }}>{error}</Text> : null}
      {!loading && orders.length === 0 ? <Text style={{ color: colors.muted, textAlign: 'center' }}>No tienes pedidos registrados.</Text> : null}
      {orders.map((order) => {
        const isOpen = selectedOrderId === order.id;
        return (
          <Pressable key={order.id} onPress={() => setSelectedOrderId(isOpen ? null : order.id)} style={[card, { gap: 10, padding: 16 }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
              <View>
                <Text style={{ color: colors.text, fontSize: 19, fontWeight: '900' }}>Pedido #{order.id}</Text>
                <Text style={{ color: colors.muted }}>{formatDate(order.fechaPedido)}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ color: colors.text, fontWeight: '900' }}>{formatCurrency(order.total)}</Text>
                <Text style={{ color: colors.blue, fontWeight: '900' }}>{formatStatus(order.estado)}</Text>
              </View>
            </View>
            {isOpen ? (
              <View style={{ gap: 10 }}>
                <View style={{ backgroundColor: colors.surfaceSoft, borderRadius: 8, gap: 5, padding: 12 }}>
                  <Text style={{ color: colors.muted }}>Dirección</Text>
                  <Text selectable style={{ color: colors.text, fontWeight: '800' }}>{order.direccionEnvio || 'Sin dirección'}</Text>
                  <Text style={{ color: colors.muted }}>Contacto</Text>
                  <Text selectable style={{ color: colors.text, fontWeight: '800' }}>{order.telefonoContacto || 'Sin teléfono'}</Text>
                </View>
                {(order.detalles || []).map((detail) => (
                  <View key={detail.id} style={{ alignItems: 'center', flexDirection: 'row', gap: 10 }}>
                    {detail.imagenUrl ? <Image source={{ uri: detail.imagenUrl }} style={{ borderRadius: 8, height: 58, width: 58 }} /> : null}
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: colors.text, fontWeight: '900' }}>{detail.producto}</Text>
                      <Text style={{ color: colors.muted }}>{detail.cantidad} unid.</Text>
                    </View>
                    <Text style={{ color: colors.text, fontWeight: '900' }}>{formatCurrency(detail.subtotal)}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
