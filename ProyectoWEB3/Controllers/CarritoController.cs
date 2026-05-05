using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Data;
using ProyectoWEB3.DTOs.Carrito;
using ProyectoWEB3.Models;

namespace ProyectoWEB3.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class CarritoController : ControllerBase
{
    private readonly AppDbContext _context;

    public CarritoController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult> GetCarrito()
    {
        var carrito = await GetOrCreateUserCart();
        return Ok(await BuildCartResponse(carrito.Id));
    }

    [HttpPost("agregar")]
    public async Task<ActionResult> Agregar(AgregarCarritoDto request)
    {
        var producto = await _context.Productos.FirstOrDefaultAsync(item => item.Id == request.ProductoId && item.Activo);

        if (producto is null)
        {
            return NotFound(new { message = "Producto no encontrado" });
        }

        var carrito = await GetOrCreateUserCart();
        var detalle = await _context.CarritoDetalles
            .FirstOrDefaultAsync(item => item.CarritoId == carrito.Id && item.ProductoId == request.ProductoId);

        var nuevaCantidad = request.Cantidad + (detalle?.Cantidad ?? 0);

        if (nuevaCantidad > producto.Stock)
        {
            return BadRequest(new { message = "La cantidad solicitada supera el stock disponible" });
        }

        if (detalle is null)
        {
            detalle = new CarritoDetalle
            {
                CarritoId = carrito.Id,
                ProductoId = producto.Id
            };
            _context.CarritoDetalles.Add(detalle);
        }

        detalle.Cantidad = nuevaCantidad;
        detalle.PrecioUnitario = producto.Precio;
        detalle.Subtotal = detalle.Cantidad * detalle.PrecioUnitario;

        await _context.SaveChangesAsync();

        return Ok(await BuildCartResponse(carrito.Id));
    }

    [HttpPut("detalle/{id:int}")]
    public async Task<ActionResult> ActualizarDetalle(int id, ActualizarCantidadDto request)
    {
        var userId = GetUserId();
        var detalle = await _context.CarritoDetalles
            .Include(item => item.Carrito)
            .Include(item => item.Producto)
            .FirstOrDefaultAsync(item => item.Id == id && item.Carrito != null && item.Carrito.UsuarioId == userId);

        if (detalle is null || detalle.Producto is null)
        {
            return NotFound(new { message = "Detalle de carrito no encontrado" });
        }

        if (request.Cantidad > detalle.Producto.Stock)
        {
            return BadRequest(new { message = "La cantidad solicitada supera el stock disponible" });
        }

        detalle.Cantidad = request.Cantidad;
        detalle.PrecioUnitario = detalle.Producto.Precio;
        detalle.Subtotal = detalle.Cantidad * detalle.PrecioUnitario;

        await _context.SaveChangesAsync();

        return Ok(await BuildCartResponse(detalle.CarritoId));
    }

    [HttpDelete("detalle/{id:int}")]
    public async Task<ActionResult> EliminarDetalle(int id)
    {
        var userId = GetUserId();
        var detalle = await _context.CarritoDetalles
            .Include(item => item.Carrito)
            .FirstOrDefaultAsync(item => item.Id == id && item.Carrito != null && item.Carrito.UsuarioId == userId);

        if (detalle is null)
        {
            return NotFound(new { message = "Detalle de carrito no encontrado" });
        }

        var carritoId = detalle.CarritoId;
        _context.CarritoDetalles.Remove(detalle);
        await _context.SaveChangesAsync();

        return Ok(await BuildCartResponse(carritoId));
    }

    [HttpDelete("vaciar")]
    public async Task<ActionResult> Vaciar()
    {
        var carrito = await GetOrCreateUserCart();
        var detalles = await _context.CarritoDetalles
            .Where(item => item.CarritoId == carrito.Id)
            .ToListAsync();

        _context.CarritoDetalles.RemoveRange(detalles);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Carrito vaciado correctamente" });
    }

    private async Task<Carrito> GetOrCreateUserCart()
    {
        var userId = GetUserId();
        var carrito = await _context.Carritos.FirstOrDefaultAsync(item => item.UsuarioId == userId && item.Activo);

        if (carrito is not null)
        {
            return carrito;
        }

        carrito = new Carrito
        {
            UsuarioId = userId,
            FechaCreacion = DateTime.UtcNow,
            Activo = true
        };

        _context.Carritos.Add(carrito);
        await _context.SaveChangesAsync();

        return carrito;
    }

    private async Task<object> BuildCartResponse(int carritoId)
    {
        var detalles = await _context.CarritoDetalles
            .AsNoTracking()
            .Include(item => item.Producto)
            .ThenInclude(producto => producto!.Categoria)
            .Where(item => item.CarritoId == carritoId)
            .Select(item => new
            {
                item.Id,
                item.ProductoId,
                Producto = item.Producto != null ? item.Producto.Nombre : string.Empty,
                Categoria = item.Producto != null && item.Producto.Categoria != null ? item.Producto.Categoria.Nombre : string.Empty,
                ImagenUrl = item.Producto != null ? item.Producto.ImagenUrl : null,
                item.Cantidad,
                item.PrecioUnitario,
                item.Subtotal
            })
            .ToListAsync();

        return new
        {
            CarritoId = carritoId,
            Detalles = detalles,
            Total = detalles.Sum(item => item.Subtotal)
        };
    }

    private int GetUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(userId, out var id) ? id : 0;
    }
}

