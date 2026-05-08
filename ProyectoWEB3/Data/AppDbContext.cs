using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Models;

namespace ProyectoWEB3.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Usuario> Usuarios => Set<Usuario>();
    public DbSet<Rol> Roles => Set<Rol>();
    public DbSet<Categoria> Categorias => Set<Categoria>();
    public DbSet<Producto> Productos => Set<Producto>();
    public DbSet<Carrito> Carritos => Set<Carrito>();
    public DbSet<CarritoDetalle> CarritoDetalles => Set<CarritoDetalle>();
    public DbSet<Pedido> Pedidos => Set<Pedido>();
    public DbSet<PedidoDetalle> PedidoDetalles => Set<PedidoDetalle>();
    public DbSet<DireccionEnvio> DireccionesEnvio => Set<DireccionEnvio>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        var seedDate = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);

        modelBuilder.Entity<Usuario>()
            .HasIndex(usuario => usuario.Email)
            .IsUnique();

        modelBuilder.Entity<Usuario>()
            .HasOne(usuario => usuario.Rol)
            .WithMany(rol => rol.Usuarios)
            .HasForeignKey(usuario => usuario.RolId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Usuario>()
            .HasOne(usuario => usuario.Carrito)
            .WithOne(carrito => carrito.Usuario)
            .HasForeignKey<Carrito>(carrito => carrito.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Usuario>()
            .HasMany(usuario => usuario.Pedidos)
            .WithOne(pedido => pedido.Usuario)
            .HasForeignKey(pedido => pedido.UsuarioId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Usuario>()
            .HasMany(usuario => usuario.DireccionesEnvio)
            .WithOne(direccion => direccion.Usuario)
            .HasForeignKey(direccion => direccion.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Categoria>()
            .HasMany(categoria => categoria.Productos)
            .WithOne(producto => producto.Categoria)
            .HasForeignKey(producto => producto.CategoriaId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Carrito>()
            .HasMany(carrito => carrito.Detalles)
            .WithOne(detalle => detalle.Carrito)
            .HasForeignKey(detalle => detalle.CarritoId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Producto>()
            .HasMany(producto => producto.CarritoDetalles)
            .WithOne(detalle => detalle.Producto)
            .HasForeignKey(detalle => detalle.ProductoId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Pedido>()
            .HasMany(pedido => pedido.Detalles)
            .WithOne(detalle => detalle.Pedido)
            .HasForeignKey(detalle => detalle.PedidoId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Producto>()
            .HasMany(producto => producto.PedidoDetalles)
            .WithOne(detalle => detalle.Producto)
            .HasForeignKey(detalle => detalle.ProductoId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Producto>()
            .Property(producto => producto.Precio)
            .HasPrecision(18, 2);

        modelBuilder.Entity<CarritoDetalle>()
            .Property(detalle => detalle.PrecioUnitario)
            .HasPrecision(18, 2);

        modelBuilder.Entity<CarritoDetalle>()
            .Property(detalle => detalle.Subtotal)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Pedido>()
            .Property(pedido => pedido.Total)
            .HasPrecision(18, 2);

        modelBuilder.Entity<PedidoDetalle>()
            .Property(detalle => detalle.PrecioUnitario)
            .HasPrecision(18, 2);

        modelBuilder.Entity<PedidoDetalle>()
            .Property(detalle => detalle.Subtotal)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Rol>().HasData(
            new Rol { Id = 1, Nombre = "Admin" },
            new Rol { Id = 2, Nombre = "Cliente" }
        );

        modelBuilder.Entity<Categoria>().HasData(
            new Categoria { Id = 1, Nombre = "Tecnología", Descripcion = "Productos tecnológicos", Activo = true },
            new Categoria { Id = 2, Nombre = "Gaming", Descripcion = "Productos para videojuegos", Activo = true },
            new Categoria { Id = 3, Nombre = "Hogar", Descripcion = "Productos para el hogar", Activo = true },
            new Categoria { Id = 4, Nombre = "Ropa", Descripcion = "Prendas y accesorios", Activo = true },
            new Categoria { Id = 5, Nombre = "Deportes", Descripcion = "Artículos deportivos", Activo = true },
            new Categoria { Id = 6, Nombre = "Libros", Descripcion = "Libros y material educativo", Activo = true },
            new Categoria { Id = 7, Nombre = "Accesorios", Descripcion = "Accesorios variados", Activo = true }
        );

        modelBuilder.Entity<Usuario>().HasData(
            new Usuario
            {
                Id = 1,
                Nombre = "Admin",
                Apellido = "ShopLite",
                Email = "admin@shoplite.com",
                PasswordHash = "$2a$11$6cY1jQj6wb7Y6yBBmq2Rk.LTVdKbo0HQE0zBD2ITQy3MFMQWLrSm.",
                RolId = 1,
                FechaRegistro = seedDate,
                Activo = true
            }
        );

        modelBuilder.Entity<Carrito>().HasData(
            new Carrito { Id = 1, UsuarioId = 1, FechaCreacion = seedDate, Activo = true }
        );

        modelBuilder.Entity<Producto>().HasData(
            new Producto { Id = 1, Nombre = "Mouse Gamer RGB", Descripcion = "Mouse gamer con luces RGB", Precio = 120, Stock = 20, ImagenUrl = "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80", CategoriaId = 2, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 2, Nombre = "Teclado Mecánico", Descripcion = "Teclado mecánico para escritorio", Precio = 250, Stock = 15, ImagenUrl = "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 3, Nombre = "Audífonos Bluetooth", Descripcion = "Audífonos inalámbricos", Precio = 180, Stock = 25, ImagenUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 4, Nombre = "Silla Gamer", Descripcion = "Silla gamer ergonómica", Precio = 950, Stock = 8, ImagenUrl = "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80", CategoriaId = 2, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 5, Nombre = "Monitor 27 pulgadas", Descripcion = "Monitor LED Full HD", Precio = 1300, Stock = 10, ImagenUrl = "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 6, Nombre = "Laptop Lenovo", Descripcion = "Laptop para estudio y trabajo", Precio = 4200, Stock = 6, ImagenUrl = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 7, Nombre = "Mochila Urbana", Descripcion = "Mochila resistente para uso diario", Precio = 160, Stock = 30, ImagenUrl = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80", CategoriaId = 7, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 8, Nombre = "Cámara Web HD", Descripcion = "Cámara web para videollamadas", Precio = 210, Stock = 12, ImagenUrl = "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 9, Nombre = "Control Xbox", Descripcion = "Control compatible para juegos", Precio = 480, Stock = 9, ImagenUrl = "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=80", CategoriaId = 2, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 10, Nombre = "Libro de Programación C#", Descripcion = "Libro introductorio de C#", Precio = 140, Stock = 18, ImagenUrl = "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80", CategoriaId = 6, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 11, Nombre = "Smartwatch Deportivo", Descripcion = "Reloj inteligente para entrenamiento y salud", Precio = 390, Stock = 14, ImagenUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80", CategoriaId = 5, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 12, Nombre = "Parlante Bluetooth", Descripcion = "Parlante portátil con sonido estéreo", Precio = 220, Stock = 22, ImagenUrl = "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 13, Nombre = "Tablet 10 pulgadas", Descripcion = "Tablet para estudio, lectura y entretenimiento", Precio = 980, Stock = 11, ImagenUrl = "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 14, Nombre = "Impresora Multifuncional", Descripcion = "Impresora compacta para oficina y hogar", Precio = 760, Stock = 9, ImagenUrl = "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 15, Nombre = "Tarjeta Gráfica RTX", Descripcion = "Tarjeta gráfica para gaming y diseño", Precio = 2850, Stock = 5, ImagenUrl = "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80", CategoriaId = 2, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 16, Nombre = "Escritorio Home Office", Descripcion = "Escritorio moderno para estudio y trabajo", Precio = 680, Stock = 13, ImagenUrl = "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80", CategoriaId = 3, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 17, Nombre = "Zapatillas Running", Descripcion = "Zapatillas livianas para correr", Precio = 430, Stock = 20, ImagenUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", CategoriaId = 5, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 18, Nombre = "Polera Básica", Descripcion = "Polera de algodón para uso diario", Precio = 85, Stock = 35, ImagenUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80", CategoriaId = 4, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 19, Nombre = "Lámpara LED Escritorio", Descripcion = "Lámpara LED ajustable para lectura", Precio = 115, Stock = 24, ImagenUrl = "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80", CategoriaId = 3, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 20, Nombre = "Power Bank 20000 mAh", Descripcion = "Batería portátil de alta capacidad", Precio = 190, Stock = 18, ImagenUrl = "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80", CategoriaId = 7, Activo = true, FechaCreacion = seedDate }
        );
    }
}
