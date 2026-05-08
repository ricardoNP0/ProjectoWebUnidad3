import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { button, buttonText, colors, input } from '../theme';

export default function RegisterScreen({ navigation }) {
  const auth = useAuth();
  const [formData, setFormData] = useState({ nombre: '', apellido: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleRegister = async () => {
    setLoading(true);
    setError('');

    try {
      await auth.register(formData);
      navigation.replace('Login');
    } catch (registerError) {
      setError(registerError.response?.data?.message || 'No se pudo registrar el usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ backgroundColor: colors.bg, flexGrow: 1, gap: 14, justifyContent: 'center', padding: 20 }}
      >
        <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 8, borderWidth: 1, gap: 12, padding: 16 }}>
          <Text style={{ color: colors.text, fontSize: 28, fontWeight: '900' }}>Crear cuenta</Text>
          {error ? <Text selectable style={{ color: colors.danger, fontWeight: '800' }}>{error}</Text> : null}
          <TextInput placeholder="Nombre" style={input} value={formData.nombre} onChangeText={(value) => updateField('nombre', value)} />
          <TextInput placeholder="Apellido" style={input} value={formData.apellido} onChangeText={(value) => updateField('apellido', value)} />
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="Correo electrónico"
            style={input}
            value={formData.email}
            onChangeText={(value) => updateField('email', value)}
          />
          <TextInput
            placeholder="Contraseña"
            secureTextEntry
            style={input}
            value={formData.password}
            onChangeText={(value) => updateField('password', value)}
          />
          <Pressable disabled={loading} onPress={handleRegister} style={[button, loading && { opacity: 0.7 }]}>
            <Text style={buttonText}>{loading ? 'Registrando...' : 'Registrar'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
