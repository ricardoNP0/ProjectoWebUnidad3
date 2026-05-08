import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useEffect, useState } from 'react';
import CartItem from '../components/CartItem';
import AppHeader from '../components/AppHeader';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { button, buttonText, card, colors, input, outlineButton, outlineButtonText, page } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function CartScreen({ navigation }) {
  const auth = useAuth();
  const [direccionEnvio, setDireccionEnvio] = useState('');
  const [telefonoContacto, setTelefonoContacto] = useState('');
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    auth.loadCart().catch(() => setMessage('No se pudo cargar el carrito'));
    api.get('/direcciones-envio')
      .then((response) => setSavedAddresses(Array.isArray(response.data) ? response.data : []))
      .catch(() => setSavedAddresses([]));
  }, []);

  const useSavedAddress = (address) => {
    setDireccionEnvio(address.direccion);
    setTelefonoContacto(address.telefonoContacto);
  };

  const handleRemove = async (detalleId) => {
    setMessage('');
    try {
      await auth.removeFromCart(detalleId);
    } catch {
      setMessage('No se pudo eliminar el producto');
    }
  };

  const handleCreateOrder = async () => {
    setLoading(true);
    setMessage('');

    try {
      const order = await auth.createOrder({ direccionEnvio, telefonoContacto });
      setDireccionEnvio('');
      setTelefonoContacto('');
      setMessage(order.message || 'Pedido creado correctamente. La tienda se contactará pronto por WhatsApp.');
      Alert.alert('Pedido confirmado', order.message || 'La tienda se contactará pronto por WhatsApp.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'No se pudo crear el pedido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={page}
      >
        <AppHeader navigation={navigation} mode={auth.rol === 'Admin' ? 'admin' : 'user'} title="Carrito" subtitle="Confirmación de compra" />
        <View style={[card, { gap: 6, padding: 16 }]}>
          <Text style={{ color: colors.text, fontSize: 24, fontWeight: '900' }}>Carrito</Text>
          <Text style={{ color: colors.muted }}>Revisa productos, dirección y contacto antes de confirmar.</Text>
        </View>

        {auth.cartItems.length === 0 ? (
          <View style={[card, { gap: 10, padding: 18 }]}>
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>Tu carrito está vacío</Text>
            <Pressable onPress={() => navigation.navigate('Home')} style={outlineButton}>
              <Text style={outlineButtonText}>Ver productos</Text>
            </Pressable>
          </View>
        ) : auth.cartItems.map((item) => (
          <CartItem key={item.id} item={item} onRemove={() => handleRemove(item.id)} />
        ))}

        <View style={[card, { gap: 12, padding: 16 }]}>
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>Confirmar pedido</Text>
          <Text style={{ color: colors.text, fontSize: 22, fontWeight: '900' }}>Total: {formatCurrency(auth.cartTotal)}</Text>
          {message ? <Text selectable style={{ color: message.includes('correctamente') || message.includes('WhatsApp') ? colors.success : colors.danger, fontWeight: '800' }}>{message}</Text> : null}

          {savedAddresses.length > 0 ? (
            <View style={{ gap: 8 }}>
              <Text style={{ color: colors.muted, fontWeight: '900' }}>Direcciones guardadas</Text>
              {savedAddresses.map((address) => (
                <Pressable key={address.id} onPress={() => useSavedAddress(address)} style={[outlineButton, { alignItems: 'flex-start' }]}>
                  <Text style={{ color: colors.text, fontWeight: '900' }}>{address.direccion}</Text>
                  <Text style={{ color: colors.muted }}>{address.telefonoContacto}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          <TextInput placeholder="Dirección de envío" value={direccionEnvio} onChangeText={setDireccionEnvio} style={input} />
          <TextInput placeholder="Teléfono de contacto" value={telefonoContacto} onChangeText={setTelefonoContacto} keyboardType="phone-pad" style={input} />
          <Pressable disabled={loading || auth.cartItems.length === 0} onPress={handleCreateOrder} style={[button, (loading || auth.cartItems.length === 0) && { opacity: 0.6 }]}>
            <Text style={buttonText}>{loading ? 'Creando...' : 'Confirmar pedido'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
