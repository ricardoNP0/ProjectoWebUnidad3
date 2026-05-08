using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Data;

namespace ProyectoWEB3.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class AdminController : ControllerBase
{
    private readonly AppDbContext _context;

    public AdminController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("resumen")]
    public async Task<ActionResult> Resumen()
    {
        var totalProductos = await _context.Productos.CountAsync(item => item.Activo);
        var totalPedidos = await _context.Pedidos.CountAsync();
        var totalVendido = await _context.Pedidos
            .Where(item => item.Estado != "Cancelado")
            .SumAsync(item => (decimal?)item.Total) ?? 0;

        return Ok(new
        {
            TotalProductos = totalProductos,
            TotalPedidos = totalPedidos,
            TotalVendido = totalVendido
        });
    }

    [HttpGet("clientes")]
    public async Task<ActionResult> Clientes()
    {
        var clientes = await _context.Usuarios
            .AsNoTracking()
            .Include(item => item.Rol)
            .Include(item => item.Pedidos)
            .Where(item => item.Activo && item.Rol != null && item.Rol.Nombre == "Cliente")
            .OrderBy(item => item.Nombre)
            .Select(item => new
            {
                item.Id,
                item.Nombre,
                item.Apellido,
                item.Email,
                item.FechaRegistro,
                TotalPedidos = item.Pedidos.Count,
                TotalComprado = item.Pedidos
                    .Where(pedido => pedido.Estado != "Cancelado")
                    .Sum(pedido => (decimal?)pedido.Total) ?? 0,
                UltimoPedido = item.Pedidos
                    .OrderByDescending(pedido => pedido.FechaPedido)
                    .Select(pedido => new
                    {
                        pedido.Id,
                        pedido.FechaPedido,
                        pedido.Estado,
                        pedido.Total,
                        pedido.DireccionEnvio,
                        pedido.TelefonoContacto
                    })
                    .FirstOrDefault()
            })
            .ToListAsync();

        return Ok(clientes);
    }
}
