import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import api from '../services/api';
import { button, buttonText, card, colors, outlineButton, outlineButtonText, page } from '../theme';
import { formatCurrency, formatDate, formatStatus } from '../utils/formatters';

export default function AdminDashboardScreen({ navigation }) {
  const [summary, setSummary] = useState({ totalProductos: 0, totalPedidos: 0, totalVendido: 0 });
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [customers, setCustomers] = useState([]);

  const loadData = async () => {
    const [summaryResponse, ordersResponse, productsResponse, categoriesResponse, customersResponse] = await Promise.all([
      api.get('/admin/resumen').catch(() => ({ data: {} })),
      api.get('/pedidos').catch(() => ({ data: [] })),
      api.get('/productos').catch(() => ({ data: [] })),
      api.get('/categorias').catch(() => ({ data: [] })),
      api.get('/admin/clientes').catch(() => ({ data: [] })),
    ]);
    setSummary(summaryResponse.data || {});
    setOrders(Array.isArray(ordersResponse.data) ? ordersResponse.data : []);
    setProducts(Array.isArray(productsResponse.data) ? productsResponse.data : []);
    setCategories(Array.isArray(categoriesResponse.data) ? categoriesResponse.data : []);
    setCustomers(Array.isArray(customersResponse.data) ? customersResponse.data : []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const metrics = useMemo(() => {
    const pendientes = orders.filter((order) => order.estado === 'Pendiente').length;
    const enCurso = orders.filter((order) => ['Confirmado', 'EnPreparacion', 'Enviado'].includes(order.estado)).length;
    const entregados = orders.filter((order) => order.estado === 'Entregado').length;
    const cancelados = orders.filter((order) => order.estado === 'Cancelado').length;
    const max = Math.max(pendientes, enCurso, entregados, cancelados, 1);

    return {
      pendientes,
      enCurso,
      entregados,
      cancelados,
      max,
      recent: orders.slice(0, 4),
    };
  }, [orders]);

  return (
    <ScrollView contentContainerStyle={page}>
      <AppHeader navigation={navigation} mode="admin" title="Panel administrador" subtitle="Resumen ejecutivo" />

      <View style={{ backgroundColor: colors.dark, borderRadius: 8, gap: 10, padding: 18 }}>
        <Text style={{ color: colors.yellow, fontWeight: '900', textTransform: 'uppercase' }}>Bienvenido</Text>
        <Text style={{ color: '#ffffff', fontSize: 30, fontWeight: '900' }}>Control de ShopLite</Text>
        <Text style={{ color: '#c7d0dc' }}>Gestiona productos, categorías, clientes y pedidos desde Android.</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Pressable onPress={() => navigation.navigate('AdminOrders')} style={[button, { backgroundColor: colors.yellow, flex: 1 }]}>
            <Text style={[buttonText, { color: colors.dark }]}>Pedidos</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate('AdminProducts')} style={[outlineButton, { borderColor: '#ffffff', flex: 1 }]}>
            <Text style={[outlineButtonText, { color: '#ffffff' }]}>Productos</Text>
          </Pressable>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Metric title="Productos" value={summary.totalProductos || products.length} />
        <Metric title="Categorías" value={categories.length} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Metric title="Clientes" value={customers.length} />
        <Metric title="Pedidos" value={summary.totalPedidos || orders.length} />
      </View>
      <Metric title="Ventas válidas" value={formatCurrency(summary.totalVendido)} />

      <View style={[card, { gap: 12, padding: 16 }]}>
        <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>Gráfico de estados</Text>
        <ChartBar label="Pendientes" value={metrics.pendientes} max={metrics.max} color="#f59e0b" />
        <ChartBar label="En curso" value={metrics.enCurso} max={metrics.max} color={colors.blue} />
        <ChartBar label="Entregados" value={metrics.entregados} max={metrics.max} color={colors.success} />
        <ChartBar label="Cancelados" value={metrics.cancelados} max={metrics.max} color={colors.danger} />
      </View>

      <View style={[card, { gap: 10, padding: 16 }]}>
        <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>Accesos de administración</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <AdminShortcut label="Productos" onPress={() => navigation.navigate('AdminProducts')} />
          <AdminShortcut label="Categorías" onPress={() => navigation.navigate('AdminCategories')} />
          <AdminShortcut label="Clientes" onPress={() => navigation.navigate('AdminCustomers')} />
          <AdminShortcut label="Pedidos" onPress={() => navigation.navigate('AdminOrders')} />
        </View>
      </View>

      <View style={[card, { gap: 10, padding: 16 }]}>
        <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>Pedidos recientes</Text>
        {metrics.recent.map((order) => (
          <View key={order.id} style={{ backgroundColor: colors.surfaceSoft, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', gap: 12, padding: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontWeight: '900' }}>Pedido #{order.id}</Text>
              <Text style={{ color: colors.muted }}>{order.cliente?.email || 'Sin correo'} · {formatDate(order.fechaPedido)}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ color: colors.text, fontWeight: '900' }}>{formatCurrency(order.total)}</Text>
              <Text style={{ color: colors.blue, fontWeight: '900' }}>{formatStatus(order.estado)}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function Metric({ title, value }) {
  return (
    <View style={[card, { flex: 1, gap: 5, minHeight: 98, padding: 14 }]}>
      <Text style={{ color: colors.muted, fontWeight: '900' }}>{title}</Text>
      <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: colors.text, fontSize: 28, fontWeight: '900' }}>{value}</Text>
    </View>
  );
}

function ChartBar({ label, value, max, color }) {
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: colors.muted, fontWeight: '900' }}>{label}</Text>
        <Text style={{ color: colors.text, fontWeight: '900' }}>{value}</Text>
      </View>
      <View style={{ backgroundColor: '#e5e7eb', borderRadius: 99, height: 12, overflow: 'hidden' }}>
        <View style={{ backgroundColor: color, borderRadius: 99, height: 12, width: `${Math.max(8, (value / max) * 100)}%` }} />
      </View>
    </View>
  );
}

function AdminShortcut({ label, onPress }) {
  return (
    <Pressable onPress={onPress} style={[outlineButton, { minWidth: '47%' }]}>
      <Text style={outlineButtonText}>{label}</Text>
    </Pressable>
  );
}
