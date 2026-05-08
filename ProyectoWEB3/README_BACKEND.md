# Backend ShopLite - ASP.NET Core Web API

Esta carpeta es el backend del proyecto ShopLite.

## Tecnología

- ASP.NET Core Web API.
- C#.
- Entity Framework Core.
- SQL Server.
- JWT Bearer Authentication.
- BCrypt.Net para contrasenas.

## Estructura

```txt
ProyectoWEB3/
├── Controllers/    Endpoints REST
├── Data/           AppDbContext y configuracion de EF Core
├── DTOs/           Objetos para requests/responses
├── Models/         Entidades de la base de datos
├── Services/       TokenService y PasswordService
├── Program.cs      Configuracion principal
└── appsettings.json
```

## Correr el backend

```bash
dotnet restore
dotnet run
```

URLs locales actuales:

```txt
http://localhost:5006
https://localhost:7009
```

OpenAPI en desarrollo:

```txt
http://localhost:5006/openapi/v1.json
```

## Base de datos

La cadena de conexion esta en `appsettings.json`:

```txt
ConnectionStrings:DefaultConnection
```

Por defecto usa SQL Server LocalDB:

```txt
Server=(localdb)\MSSQLLocalDB;Database=ShopLiteDb;Trusted_Connection=True;TrustServerCertificate=True;
```

Si usas SQL Server normal o SQL Server Express, cambia esa cadena antes de ejecutar la migracion.

## Crear o actualizar la base

```bash
dotnet tool restore
dotnet tool run dotnet-ef database update
```

La migracion inicial ya esta creada en la carpeta `Migrations`.

## Usuario admin inicial

```txt
Email: admin@shoplite.com
Password: Admin123*
```

## Endpoints principales

Swagger:

```txt
http://localhost:5006/swagger
https://localhost:7009/swagger
```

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
