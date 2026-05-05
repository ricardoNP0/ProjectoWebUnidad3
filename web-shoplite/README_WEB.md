# Web ShopLite - React + Vite

Esta carpeta es la aplicacion web para computadora.

## Tecnologia

- React.
- Vite.
- JavaScript.
- Axios.
- React Router DOM.
- localStorage para token JWT.

## Instalar y correr

```bash
npm install
npm run dev
```

La web normalmente abre en:

```txt
http://localhost:5173
```

## Configurar API

Crear un archivo `.env` copiando `.env.example`:

```txt
VITE_API_URL=http://localhost:5006/api
```

Si el backend cambia de puerto, actualizar ese valor.

## Estructura

```txt
src/
├── components/
├── context/
├── pages/
├── services/
├── App.jsx
└── main.jsx
```

## Pendiente para Camila

1. Cambiar datos demo por consumo real con `src/services/api.js`.
2. Implementar login real contra `/api/auth/login`.
3. Implementar catalogo, carrito, pedidos y panel admin.
4. Guardar `token` y `rol` reales en `AuthContext`.

