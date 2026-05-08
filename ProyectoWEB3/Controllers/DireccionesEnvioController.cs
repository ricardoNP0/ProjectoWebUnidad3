using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Data;

namespace ProyectoWEB3.Controllers;

[Authorize]
[ApiController]
[Route("api/direcciones-envio")]
public class DireccionesEnvioController : ControllerBase
{
    private readonly AppDbContext _context;

    public DireccionesEnvioController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult> GetMisDirecciones()
    {
        var userId = GetUserId();
        var direcciones = await _context.DireccionesEnvio
            .AsNoTracking()
            .Where(item => item.UsuarioId == userId && item.Activa)
            .OrderByDescending(item => item.UltimoUso)
            .Select(item => new
            {
                item.Id,
                item.Direccion,
                item.TelefonoContacto,
                item.UltimoUso
            })
            .ToListAsync();

        return Ok(direcciones);
    }

    private int GetUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(userId, out var id) ? id : 0;
    }
}
