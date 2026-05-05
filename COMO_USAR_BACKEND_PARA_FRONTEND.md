# Como usar el backend para probar web y Android

Este archivo es para Camila y Santiago cuando descarguen el proyecto desde GitHub.

## 1. Levantar el backend

Desde la raiz del repositorio:

```bash
cd ProyectoWEB3
dotnet restore
dotnet tool restore
dotnet tool run dotnet-ef database update
dotnet run
```

El backend queda configurado por ahora en:

```txt
http://localhost:5006
https://localhost:7009
```

La API se consumira agregando `/api` al final:

```txt
http://localhost:5006/api
https://localhost:7009/api
```

Swagger para probar:

```txt
http://localhost:5006/swagger
```

Usuario administrador inicial:

```txt
Email: admin@shoplite.com
Password: Admin123*
```

## 2. Web React

En la web se puede usar `localhost` porque corre en la misma computadora:

```txt
VITE_API_URL=http://localhost:5006/api
```

Ese valor va en:

```txt
web-shoplite/.env
```

## 3. Android con Expo

En celular fisico no se debe usar `localhost`, porque `localhost` seria el propio telefono.

Santiago debe usar la IP local de la computadora donde corre el backend:

```txt
http://192.168.1.X:5006/api
```

Ejemplo:

```js
const API_URL = "http://192.168.1.20:5006/api";
```

Ese valor va en:

```txt
android-shoplite/src/services/api.js
```

## 4. Endpoints planeados

Auth:

```txt
POST /api/auth/register
POST /api/auth/login
GET /api/auth/perfil
```

Productos:

```txt
GET /api/productos
GET /api/productos/{id}
GET /api/productos/buscar?texto=mouse
GET /api/productos/categoria/{categoriaId}
POST /api/productos
PUT /api/productos/{id}
DELETE /api/productos/{id}
```

Categorias:

```txt
GET /api/categorias
GET /api/categorias/{id}
POST /api/categorias
PUT /api/categorias/{id}
DELETE /api/categorias/{id}
```

Carrito:

```txt
GET /api/carrito
POST /api/carrito/agregar
PUT /api/carrito/detalle/{id}
DELETE /api/carrito/detalle/{id}
DELETE /api/carrito/vaciar
```

Pedidos:

```txt
POST /api/pedidos/crear
GET /api/pedidos/mis-pedidos
GET /api/pedidos/{id}
GET /api/pedidos
PUT /api/pedidos/{id}/estado
```

## 5. Token JWT

Cuando el backend devuelva el token, web y Android deben enviarlo asi:

```txt
Authorization: Bearer TOKEN_AQUI
```
