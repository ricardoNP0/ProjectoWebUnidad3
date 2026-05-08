# ShopLite - Proyecto Final Unidad 3

Sistema multiplataforma tipo mini Amazon para gestionar catálogo, carrito, pedidos, clientes y administración.

## Estructura

```txt
ProyectoWEB3/       Backend ASP.NET Core Web API + SQL Server
web-shoplite/       Frontend web React + Vite
android-shoplite/   App móvil React Native + Expo
```

## Requisitos

- .NET SDK 10 o compatible con el proyecto.
- SQL Server LocalDB o SQL Server.
- Node.js 20 o superior.
- Expo Go en el teléfono para probar Android.
- Git.

## Credenciales

Administrador:

```txt
Correo: admin@shoplite.com
Contraseña: Admin123*
```

Cliente:

```txt
Puedes registrar un cliente desde la web o desde Android.
```

## Backend

```powershell
cd ProyectoWEB3
dotnet restore
dotnet tool restore
dotnet tool run dotnet-ef database update
dotnet run --urls http://0.0.0.0:5006
```

API local:

```txt
http://localhost:5006/api
```

Para probar desde un teléfono, el backend debe correr con `0.0.0.0` como arriba y el teléfono debe estar en la misma red WiFi que la computadora.

## Web

```powershell
cd web-shoplite
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

Abrir:

```txt
http://127.0.0.1:5173
```

Si necesitas apuntar a otra API:

```powershell
$env:VITE_API_URL="http://localhost:5006/api"
npm run dev
```

## Android / Expo

Primero averigua la IP de tu computadora:

```powershell
ipconfig
```

Busca la IPv4 de tu WiFi. Ejemplo:

```txt
192.168.2.162
```

Luego inicia Android apuntando a esa IP:

```powershell
cd android-shoplite
npm install
$env:EXPO_PUBLIC_API_URL="http://TU_IP_DE_LA_COMPU:5006/api"
npm start
```

Ejemplo real:

```powershell
$env:EXPO_PUBLIC_API_URL="http://192.168.2.162:5006/api"
npm start
```

Después escanea el QR con Expo Go.

Importante:

- Backend debe estar corriendo antes de abrir la app.
- Teléfono y computadora deben estar en la misma red.
- Si no conecta, revisa el Firewall de Windows y permite el puerto `5006`.
- No uses `localhost` en el teléfono; usa la IP de la computadora.

## Funcionalidades

Cliente:

- Registro e inicio de sesión.
- Catálogo con imágenes.
- Búsqueda de productos.
- Detalle de producto.
- Carrito.
- Direcciones guardadas.
- Confirmación de pedido.
- Historial y detalle de pedidos.

Administrador:

- Panel de resumen.
- Gestión de pedidos.
- Cambio de estados.
- Visualización de clientes.
- Visualización de productos y categorías.
- Contacto y dirección de envío por pedido.
- Vista web y móvil para administración.

## Estados de pedido

```txt
Pendiente
Confirmado
En preparación
Enviado
Entregado
Cancelado
```

## Notas de desarrollo

- La moneda visual del proyecto es `Bs`.
- Las imágenes de productos usan URLs externas.
- El backend usa JWT para proteger rutas privadas.
- Las rutas admin requieren usuario con rol `Admin`.

## Git

Antes de subir:

```powershell
git status
git add .
git commit -m "Actualiza proyecto ShopLite final"
git push origin main
```

Si el remoto tiene historial distinto y Git lo rechaza, se puede usar:

```powershell
git push origin main --force
```

Usar `--force` solo si estás seguro de reemplazar el contenido remoto.
