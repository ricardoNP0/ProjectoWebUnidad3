import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import api from '../services/api';
import { card, colors, input, page } from '../theme';
import { formatCurrency, formatDate, formatStatus } from '../utils/formatters';

export default function AdminCustomersScreen({ navigation }) {
  const [customers, setCustomers] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.get('/admin/clientes')
      .then((response) => setCustomers(Array.isArray(response.data) ? response.data : []))
      .catch(() => setCustomers([]));
  }, []);

  const filteredCustomers = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return customers.filter((customer) => {
      const text = `${customer.nombre} ${customer.apellido} ${customer.email} ${customer.ultimoPedido?.telefonoContacto || ''} ${customer.ultimoPedido?.direccionEnvio || ''}`.toLowerCase();
      return !cleanQuery || text.includes(cleanQuery);
    });
  }, [customers, query]);

  return (
    <ScrollView contentContainerStyle={page}>
      <AppHeader navigation={navigation} mode="admin" title="Clientes" subtitle={`${customers.length} clientes registrados`} />
      <TextInput placeholder="Buscar cliente, correo, teléfono o dirección" value={query} onChangeText={setQuery} style={input} />
      {filteredCustomers.map((customer) => (
        <View key={customer.id} style={[card, { gap: 8, padding: 16 }]}>
          <Text style={{ color: colors.text, fontSize: 19, fontWeight: '900' }}>{customer.nombre} {customer.apellido}</Text>
          <Text selectable style={{ color: colors.muted }}>{customer.email}</Text>
          <Text style={{ color: colors.text, fontWeight: '900' }}>{customer.totalPedidos} pedidos · {formatCurrency(customer.totalComprado)}</Text>
          {customer.ultimoPedido ? (
            <View style={{ backgroundColor: colors.surfaceSoft, borderRadius: 8, gap: 4, padding: 10 }}>
              <Text style={{ color: colors.muted }}>Último pedido #{customer.ultimoPedido.id} · {formatDate(customer.ultimoPedido.fechaPedido)}</Text>
              <Text style={{ color: colors.blue, fontWeight: '900' }}>{formatStatus(customer.ultimoPedido.estado)}</Text>
              <Text selectable style={{ color: colors.text }}>{customer.ultimoPedido.telefonoContacto || 'Sin teléfono'}</Text>
              <Text selectable style={{ color: colors.text }}>{customer.ultimoPedido.direccionEnvio || 'Sin dirección'}</Text>
            </View>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}
