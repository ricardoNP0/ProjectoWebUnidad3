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
}

