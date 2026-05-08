using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Data;
using ProyectoWEB3.DTOs.Pedidos;
using ProyectoWEB3.Models;

namespace ProyectoWEB3.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class PedidosController : ControllerBase
{
    private static readonly HashSet<string> EstadosPermitidos = new(StringComparer.OrdinalIgnoreCase)
    {
        "Pendiente",
        "Confirmado",
        "EnPreparacion",
        "Enviado",
        "Entregado",
        "Cancelado"
    };

    private readonly AppDbContext _context;

    public PedidosController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("crear")]
    public async Task<ActionResult> Crear(CrearPedidoDto request)
    {
        var userId = GetUserId();
        var carrito = await _context.Carritos
            .Include(item => item.Detalles)
            .ThenInclude(detalle => detalle.Producto)
            .FirstOrDefaultAsync(item => item.UsuarioId == userId && item.Activo);

        if (carrito is null || !carrito.Detalles.Any())
        {
            return BadRequest(new { message = "El carrito esta vacio" });
        }

        foreach (var detalle in carrito.Detalles)
        {
            if (detalle.Producto is null || !detalle.Producto.Activo)
            {
                return BadRequest(new { message = "Un producto del carrito ya no esta disponible" });
            }

            if (detalle.Cantidad > detalle.Producto.Stock)
            {
                return BadRequest(new { message = $"Stock insuficiente para {detalle.Producto.Nombre}" });
            }
        }

        await using var transaction = await _context.Database.BeginTransactionAsync();

        var direccionEnvio = request.DireccionEnvio.Trim();
        var telefonoContacto = request.TelefonoContacto.Trim();

        var pedido = new Pedido
        {
            UsuarioId = userId,
            FechaPedido = DateTime.UtcNow,
            Estado = "Pendiente",
            DireccionEnvio = direccionEnvio,
            TelefonoContacto = telefonoContacto
        };

        foreach (var item in carrito.Detalles)
        {
            var producto = item.Producto!;
            item.PrecioUnitario = producto.Precio;
            item.Subtotal = item.Cantidad * item.PrecioUnitario;

            pedido.Detalles.Add(new PedidoDetalle
            {
                ProductoId = producto.Id,
                Cantidad = item.Cantidad,
                PrecioUnitario = item.PrecioUnitario,
                Subtotal = item.Subtotal
            });

            producto.Stock -= item.Cantidad;
        }

        pedido.Total = pedido.Detalles.Sum(item => item.Subtotal);

        var direccionGuardada = await _context.DireccionesEnvio.FirstOrDefaultAsync(item =>
            item.UsuarioId == userId
            && item.Activa
            && item.Direccion == direccionEnvio
            && item.TelefonoContacto == telefonoContacto);

        if (direccionGuardada is null)
        {
            _context.DireccionesEnvio.Add(new DireccionEnvio
            {
                UsuarioId = userId,
                Direccion = direccionEnvio,
                TelefonoContacto = telefonoContacto,
                UltimoUso = DateTime.UtcNow,
                Activa = true
            });
        }
        else
        {
            direccionGuardada.UltimoUso = DateTime.UtcNow;
        }

        _context.Pedidos.Add(pedido);
        _context.CarritoDetalles.RemoveRange(carrito.Detalles);

        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return Ok(new
        {
            message = "Pedido creado correctamente. La tienda se contactará pronto contigo por WhatsApp para coordinar la entrega.",
            pedido.Id,
            pedido.Total,
            pedido.Estado
        });
    }

    [HttpGet("mis-pedidos")]
    public async Task<ActionResult> MisPedidos()
    {
        var userId = GetUserId();
        var pedidos = await PedidoQuery()
            .Where(item => item.UsuarioId == userId)
            .OrderByDescending(item => item.FechaPedido)
            .Select(item => ToPedidoResponse(item))
            .ToListAsync();

        return Ok(pedidos);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult> GetById(int id)
    {
        var userId = GetUserId();
        var isAdmin = User.IsInRole("Admin");
        var pedido = await PedidoQuery()
            .Where(item => item.Id == id && (isAdmin || item.UsuarioId == userId))
            .Select(item => ToPedidoResponse(item))
            .FirstOrDefaultAsync();

        return pedido is null ? NotFound(new { message = "Pedido no encontrado" }) : Ok(pedido);
    }

    [Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<ActionResult> GetAll()
    {
        var pedidos = await PedidoQuery()
            .OrderByDescending(item => item.FechaPedido)
            .Select(item => ToPedidoResponse(item))
            .ToListAsync();

        return Ok(pedidos);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}/estado")]
    public async Task<ActionResult> CambiarEstado(int id, CambiarEstadoPedidoDto request)
    {
        var estado = request.Estado.Trim();

        if (!EstadosPermitidos.Contains(estado))
        {
            return BadRequest(new { message = "Estado de pedido no valido" });
        }

        var pedido = await _context.Pedidos.FindAsync(id);

        if (pedido is null)
        {
            return NotFound(new { message = "Pedido no encontrado" });
        }

        pedido.Estado = EstadosPermitidos.First(item => item.Equals(estado, StringComparison.OrdinalIgnoreCase));
        await _context.SaveChangesAsync();

        return Ok(new { message = "Estado actualizado correctamente", pedido.Id, pedido.Estado });
    }

    private IQueryable<Pedido> PedidoQuery()
    {
        return _context.Pedidos
            .AsNoTracking()
            .Include(item => item.Usuario)
            .Include(item => item.Detalles)
            .ThenInclude(detalle => detalle.Producto);
    }

    private static object ToPedidoResponse(Pedido pedido)
    {
        return new
        {
            pedido.Id,
            pedido.FechaPedido,
            pedido.Estado,
            pedido.Total,
            pedido.DireccionEnvio,
            pedido.TelefonoContacto,
            Cliente = pedido.Usuario is null ? null : new
            {
                pedido.Usuario.Id,
                pedido.Usuario.Nombre,
                pedido.Usuario.Apellido,
                pedido.Usuario.Email
            },
            Detalles = pedido.Detalles.Select(detalle => new
            {
                detalle.Id,
                detalle.ProductoId,
                Producto = detalle.Producto != null ? detalle.Producto.Nombre : string.Empty,
                ImagenUrl = detalle.Producto != null ? detalle.Producto.ImagenUrl : null,
                Descripcion = detalle.Producto != null ? detalle.Producto.Descripcion : null,
                detalle.Cantidad,
                detalle.PrecioUnitario,
                detalle.Subtotal
            })
        };
    }

    private int GetUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(userId, out var id) ? id : 0;
    }
}
