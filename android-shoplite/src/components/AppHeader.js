import { Modal, Pressable, Text, View } from 'react-native';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme';

export default function AppHeader({ navigation, title = 'ShopLite', subtitle, mode = 'user' }) {
  const auth = useAuth();
  const [open, setOpen] = useState(false);
  const isAdmin = mode === 'admin';
  const displayName = auth.user?.nombre || (isAdmin ? 'Admin' : 'Usuario');

  const goTo = (screen, params) => {
    setOpen(false);
    navigation.navigate(screen, params);
  };

  const logout = async () => {
    setOpen(false);
    await auth.logout();
    navigation.replace('Login');
  };

  const menuItems = isAdmin
    ? [
        ['Resumen', () => goTo('AdminDashboard')],
        ['Productos', () => goTo('AdminProducts')],
        ['Categorías', () => goTo('AdminCategories')],
        ['Clientes', () => goTo('AdminCustomers')],
        ['Pedidos', () => goTo('AdminOrders')],
        ['Ver tienda', () => goTo('Home', { allowAdmin: true })],
      ]
    : [
        ['Tienda', () => goTo('Home')],
        ['Carrito', () => goTo('Cart')],
        ['Mis pedidos', () => goTo('Orders')],
      ];

  return (
    <View style={{ backgroundColor: colors.dark, borderRadius: 8, gap: 12, padding: 16 }}>
      <View style={{ alignItems: 'center', flexDirection: 'row', gap: 12, justifyContent: 'space-between' }}>
        <Pressable onPress={() => setOpen(true)} style={{ backgroundColor: colors.yellow, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 }}>
          <Text style={{ color: colors.dark, fontSize: 22, fontWeight: '900' }}>☰</Text>
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#ffffff', fontSize: 22, fontWeight: '900' }}>{title}</Text>
          {subtitle ? <Text style={{ color: '#c7d0dc' }}>{subtitle}</Text> : null}
        </View>
        <Text style={{ color: '#ffffff', fontWeight: '900', textAlign: 'right' }}>Hola,{'\n'}{displayName}</Text>
      </View>

      <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable onPress={() => setOpen(false)} style={{ backgroundColor: 'rgba(0,0,0,0.45)', flex: 1 }}>
          <View style={{ backgroundColor: '#ffffff', borderRadius: 8, gap: 8, margin: 18, marginTop: 60, padding: 16 }}>
            <Text style={{ color: colors.text, fontSize: 22, fontWeight: '900' }}>{isAdmin ? 'Menú administrador' : 'Menú ShopLite'}</Text>
            {menuItems.map(([label, action]) => (
              <Pressable key={label} onPress={action} style={{ borderBottomColor: colors.border, borderBottomWidth: 1, paddingVertical: 13 }}>
                <Text style={{ color: colors.text, fontSize: 17, fontWeight: '900' }}>{label}</Text>
              </Pressable>
            ))}
            <Pressable onPress={logout} style={{ backgroundColor: colors.danger, borderRadius: 8, marginTop: 6, padding: 13 }}>
              <Text style={{ color: '#ffffff', fontWeight: '900', textAlign: 'center' }}>Cerrar sesión</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
