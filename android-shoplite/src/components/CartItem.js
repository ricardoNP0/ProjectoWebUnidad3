import { Image, Pressable, Text, View } from 'react-native';
import { card, colors } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function CartItem({ item, onRemove }) {
  return (
    <View style={[card, { alignItems: 'center', flexDirection: 'row', gap: 12, padding: 12 }]}>
      {item.imagenUrl ? <Image source={{ uri: item.imagenUrl }} style={{ backgroundColor: '#eef2f7', borderRadius: 8, height: 76, width: 76 }} resizeMode="cover" /> : null}
      <View style={{ flex: 1, gap: 5 }}>
        <Text numberOfLines={2} style={{ color: colors.text, fontSize: 17, fontWeight: '900' }}>{item.producto}</Text>
        <Text style={{ color: colors.muted }}>Cantidad: {item.cantidad}</Text>
        <Text style={{ color: colors.text, fontWeight: '900' }}>Subtotal: {formatCurrency(item.subtotal)}</Text>
      </View>
      <Pressable onPress={onRemove} style={{ backgroundColor: colors.danger, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 }}>
        <Text style={{ color: '#ffffff', fontWeight: '900' }}>Eliminar</Text>
      </Pressable>
    </View>
  );
}
