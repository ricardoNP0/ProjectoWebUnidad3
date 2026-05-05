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
            new Categoria { Id = 1, Nombre = "Tecnologia", Descripcion = "Productos tecnologicos", Activo = true },
            new Categoria { Id = 2, Nombre = "Gaming", Descripcion = "Productos para videojuegos", Activo = true },
            new Categoria { Id = 3, Nombre = "Hogar", Descripcion = "Productos para el hogar", Activo = true },
            new Categoria { Id = 4, Nombre = "Ropa", Descripcion = "Prendas y accesorios", Activo = true },
            new Categoria { Id = 5, Nombre = "Deportes", Descripcion = "Articulos deportivos", Activo = true },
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
            new Producto { Id = 1, Nombre = "Mouse Gamer RGB", Descripcion = "Mouse gamer con luces RGB", Precio = 120, Stock = 20, ImagenUrl = "https://placehold.co/600x400?text=Mouse+Gamer", CategoriaId = 2, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 2, Nombre = "Teclado Mecanico", Descripcion = "Teclado mecanico para escritorio", Precio = 250, Stock = 15, ImagenUrl = "https://placehold.co/600x400?text=Teclado", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 3, Nombre = "Audifonos Bluetooth", Descripcion = "Audifonos inalambricos", Precio = 180, Stock = 25, ImagenUrl = "https://placehold.co/600x400?text=Audifonos", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 4, Nombre = "Silla Gamer", Descripcion = "Silla gamer ergonomica", Precio = 950, Stock = 8, ImagenUrl = "https://placehold.co/600x400?text=Silla+Gamer", CategoriaId = 2, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 5, Nombre = "Monitor 27 pulgadas", Descripcion = "Monitor LED Full HD", Precio = 1300, Stock = 10, ImagenUrl = "https://placehold.co/600x400?text=Monitor", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 6, Nombre = "Laptop Lenovo", Descripcion = "Laptop para estudio y trabajo", Precio = 4200, Stock = 6, ImagenUrl = "https://placehold.co/600x400?text=Laptop", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 7, Nombre = "Mochila Urbana", Descripcion = "Mochila resistente para uso diario", Precio = 160, Stock = 30, ImagenUrl = "https://placehold.co/600x400?text=Mochila", CategoriaId = 7, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 8, Nombre = "Camara Web HD", Descripcion = "Camara web para videollamadas", Precio = 210, Stock = 12, ImagenUrl = "https://placehold.co/600x400?text=Camara", CategoriaId = 1, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 9, Nombre = "Control Xbox", Descripcion = "Control compatible para juegos", Precio = 480, Stock = 9, ImagenUrl = "https://placehold.co/600x400?text=Control", CategoriaId = 2, Activo = true, FechaCreacion = seedDate },
            new Producto { Id = 10, Nombre = "Libro de Programacion C#", Descripcion = "Libro introductorio de C#", Precio = 140, Stock = 18, ImagenUrl = "https://placehold.co/600x400?text=Libro+C%23", CategoriaId = 6, Activo = true, FechaCreacion = seedDate }
        );
    }
}
