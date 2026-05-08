import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { button, buttonText, colors, input } from '../theme';

export default function LoginScreen({ navigation }) {
  const auth = useAuth();
  const [email, setEmail] = useState('admin@shoplite.com');
  const [password, setPassword] = useState('Admin123*');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth.loadingSession && auth.isAuthenticated) {
      navigation.replace(auth.rol === 'Admin' ? 'AdminDashboard' : 'Home');
    }
  }, [auth.isAuthenticated, auth.loadingSession, auth.rol, navigation]);

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const authData = await auth.login({ email, password });
      navigation.replace(authData.rol === 'Admin' ? 'AdminDashboard' : 'Home');
    } catch (loginError) {
      setError(loginError.response?.data?.message || 'No se pudo iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, backgroundColor: colors.dark }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, gap: 16, justifyContent: 'center', padding: 22 }}
      >
        <View style={{ gap: 8, marginBottom: 12 }}>
          <Text style={{ color: colors.yellow, fontSize: 14, fontWeight: '900', textTransform: 'uppercase' }}>ShopLite</Text>
          <Text style={{ color: '#ffffff', fontSize: 38, fontWeight: '900' }}>Bienvenido</Text>
          <Text style={{ color: '#c7d0dc', fontSize: 16 }}>Ingresa como cliente o administrador para continuar.</Text>
        </View>

        <View style={{ backgroundColor: '#ffffff', borderRadius: 8, gap: 12, padding: 16 }}>
          <Text style={{ color: colors.text, fontSize: 22, fontWeight: '900' }}>Iniciar sesión</Text>
          {error ? <Text selectable style={{ color: colors.danger, fontWeight: '800' }}>{error}</Text> : null}
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="Correo electrónico"
            returnKeyType="next"
            style={input}
            textContentType="emailAddress"
            value={email}
          />
          <TextInput
            onChangeText={setPassword}
            placeholder="Contraseña"
            returnKeyType="done"
            secureTextEntry
            style={input}
            textContentType="password"
            value={password}
          />
          <Pressable disabled={loading} onPress={handleLogin} style={[button, loading && { opacity: 0.7 }]}>
            <Text style={buttonText}>{loading ? 'Entrando...' : 'Entrar'}</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate('Register')}>
            <Text style={{ color: colors.blue, fontWeight: '800', textAlign: 'center' }}>Crear cuenta de cliente</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
