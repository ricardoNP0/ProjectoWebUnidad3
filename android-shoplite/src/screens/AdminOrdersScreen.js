import { useEffect, useMemo, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import api from '../services/api';
import { button, buttonText, card, colors, input, outlineButton, outlineButtonText, page } from '../theme';
import { formatCurrency, formatDate, formatStatus } from '../utils/formatters';

const ESTADOS = ['Pendiente', 'Confirmado', 'EnPreparacion', 'Enviado', 'Entregado', 'Cancelado'];

export default function AdminOrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [message, setMessage] = useState('');

  const loadOrders = async () => {
    const response = await api.get('/pedidos');
    setOrders(Array.isArray(response.data) ? response.data : []);
  };

  useEffect(() => {
    loadOrders().catch(() => setMessage('No se pudieron cargar los pedidos'));
  }, []);

  const filteredOrders = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return orders.filter((order) => {
      const cliente = order.cliente || {};
      const text = [
        order.id,
        cliente.nombre,
        cliente.apellido,
        cliente.email,
        order.telefonoContacto,
        order.direccionEnvio,
        order.estado,
      ].join(' ').toLowerCase();
      const matchStatus = statusFilter === 'Todos' || order.estado === statusFilter;
      return matchStatus && (!cleanQuery || text.includes(cleanQuery));
    });
  }, [orders, query, statusFilter]);

  const updateStatus = async (orderId, estado) => {
    await api.put(`/pedidos/${orderId}/estado`, { estado });
    setOrders((current) => current.map((order) => order.id === orderId ? { ...order, estado } : order));
    setMessage(`Estado actualizado a ${formatStatus(estado)}`);
    Alert.alert('Estado actualizado', `Pedido #${orderId}: ${formatStatus(estado)}`);
  };

  return (
    <ScrollView contentContainerStyle={page} keyboardShouldPersistTaps="handled">
      <AppHeader navigation={navigation} mode="admin" title="Pedidos" subtitle="Gestión operativa" />
      <View style={[card, { gap: 8, padding: 16 }]}>
        <Text style={{ color: colors.text, fontSize: 24, fontWeight: '900' }}>Gestión de pedidos</Text>
        <Text style={{ color: colors.muted }}>Busca, filtra y revisa datos de envío para contactar al cliente.</Text>
      </View>

      {message ? <Text selectable style={{ color: message.includes('actualizado') ? colors.success : colors.danger, fontWeight: '900' }}>{message}</Text> : null}

      <TextInput
        placeholder="Buscar cliente, correo, teléfono, dirección o ID"
        value={query}
        onChangeText={setQuery}
        style={input}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {['Todos', ...ESTADOS].map((estado) => (
          <Pressable
            key={estado}
            onPress={() => setStatusFilter(estado)}
            style={[statusFilter === estado ? button : outlineButton, { minWidth: 118, paddingHorizontal: 12 }]}
          >
            <Text style={statusFilter === estado ? buttonText : outlineButtonText}>{estado === 'Todos' ? 'Todos' : formatStatus(estado)}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {filteredOrders.map((order) => {
        const open = selectedId === order.id;
        const cliente = order.cliente || {};
        const fullName = `${cliente.nombre || ''} ${cliente.apellido || ''}`.trim() || cliente.email || 'Cliente';
        return (
          <View key={order.id} style={[card, { gap: 10, padding: 16 }]}>
            <Pressable onPress={() => setSelectedId(open ? null : order.id)} style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text, fontSize: 19, fontWeight: '900' }}>Pedido #{order.id}</Text>
                  <Text style={{ color: colors.muted }}>{fullName}</Text>
                  <Text selectable style={{ color: colors.muted }}>{cliente.email || 'Sin correo'}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ color: colors.text, fontWeight: '900' }}>{formatCurrency(order.total)}</Text>
                  <Text style={{ color: colors.blue, fontWeight: '900' }}>{formatStatus(order.estado)}</Text>
                </View>
              </View>
              <Text style={{ color: colors.muted }}>{formatDate(order.fechaPedido)}</Text>
            </Pressable>

            {open ? (
              <View style={{ gap: 10 }}>
                <View style={{ backgroundColor: colors.surfaceSoft, borderRadius: 8, gap: 6, padding: 12 }}>
                  <Text style={{ color: colors.muted, fontWeight: '900' }}>Contacto</Text>
                  <Text selectable style={{ color: colors.text, fontWeight: '900' }}>{order.telefonoContacto || 'Sin teléfono'}</Text>
                  <Text style={{ color: colors.muted, fontWeight: '900' }}>Dirección</Text>
                  <Text selectable style={{ color: colors.text, fontWeight: '900' }}>{order.direccionEnvio || 'Sin dirección'}</Text>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                  {ESTADOS.map((estado) => (
                    <Pressable
                      key={estado}
                      onPress={() => updateStatus(order.id, estado)}
                      style={[order.estado === estado ? button : outlineButton, { minWidth: 130, paddingHorizontal: 12 }]}
                    >
                      <Text style={order.estado === estado ? buttonText : outlineButtonText}>{formatStatus(estado)}</Text>
                    </Pressable>
                  ))}
                </ScrollView>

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
          </View>
        );
      })}

      {filteredOrders.length === 0 ? (
        <Text style={{ color: colors.muted, textAlign: 'center' }}>No hay pedidos para esos filtros.</Text>
      ) : null}
    </ScrollView>
  );
}
