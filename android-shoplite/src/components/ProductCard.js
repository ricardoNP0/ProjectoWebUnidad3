import { Image, Pressable, Text, View } from 'react-native';
import { button, buttonText, card, colors, outlineButton, outlineButtonText } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function ProductCard({ product, onAdd, onPress }) {
  return (
    <View style={[card, { overflow: 'hidden' }]}>
      <Pressable onPress={onPress}>
        {product.imagenUrl ? (
          <Image source={{ uri: product.imagenUrl }} style={{ backgroundColor: '#eef2f7', height: 220, width: '100%' }} resizeMode="cover" />
        ) : null}
        <View style={{ gap: 7, padding: 16 }}>
          <Text style={{ color: colors.muted, fontSize: 12, fontWeight: '900' }}>{product.categoria || 'Sin categoría'}</Text>
          <Text numberOfLines={2} style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>{product.nombre}</Text>
          <Text numberOfLines={2} style={{ color: colors.muted, fontSize: 15 }}>{product.descripcion}</Text>
          <Text style={{ color: colors.text, fontSize: 25, fontWeight: '900' }}>{formatCurrency(product.precio)}</Text>
        </View>
      </Pressable>
      <View style={{ gap: 8, paddingHorizontal: 16, paddingBottom: 16 }}>
        <Pressable onPress={onPress} style={outlineButton}>
          <Text style={outlineButtonText}>Ver detalle</Text>
        </Pressable>
        <Pressable onPress={onAdd} style={button}>
          <Text style={buttonText}>Agregar al carrito</Text>
        </Pressable>
      </View>
    </View>
  );
}
