# Android ShopLite - React Native con Expo

Esta carpeta es la aplicacion movil Android.

## Tecnologia

- React Native.
- Expo.
- JavaScript.
- Axios.
- React Navigation.
- AsyncStorage para token JWT.

## Instalar y correr

```bash
npm install
npm start
```

Luego:

- Presionar `a` para abrir emulador Android.
- O escanear el QR con Expo Go desde el celular.

## Configurar API

Por defecto la app usa esta URL, util para el emulador Android:

```txt
http://10.0.2.2:5006/api
```

Para usar otra direccion sin tocar el codigo, define la variable:

```bash
EXPO_PUBLIC_API_URL=http://192.168.1.X:5006/api npm start
```

Si usas celular fisico, debes usar la IP local de la computadora:

```txt
http://192.168.1.X:5006/api
```

No usar `localhost` en celular fisico.

## Estructura

```txt
src/
├── components/
├── context/
├── navigation/
├── screens/
└── services/
```

## Pendiente para Santiago

1. Cambiar datos demo por consumo real con `src/services/api.js`.
2. Implementar login real contra `/api/auth/login`.
3. Guardar token real en AsyncStorage.
4. Implementar catalogo, detalle, carrito, crear pedido e historial.
