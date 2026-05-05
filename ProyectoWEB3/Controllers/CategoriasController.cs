using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Data;
using ProyectoWEB3.DTOs.Categorias;
using ProyectoWEB3.Models;

namespace ProyectoWEB3.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriasController : ControllerBase
{
    private readonly AppDbContext _context;

    public CategoriasController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult> GetAll()
    {
        var categorias = await _context.Categorias
            .Where(item => item.Activo)
            .OrderBy(item => item.Nombre)
            .Select(item => new
            {
                item.Id,
                item.Nombre,
                item.Descripcion,
                item.Activo
            })
            .ToListAsync();

        return Ok(categorias);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult> GetById(int id)
    {
        var categoria = await _context.Categorias
            .Where(item => item.Id == id && item.Activo)
            .Select(item => new
            {
                item.Id,
                item.Nombre,
                item.Descripcion,
                item.Activo
            })
            .FirstOrDefaultAsync();

        return categoria is null ? NotFound(new { message = "Categoria no encontrada" }) : Ok(categoria);
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult> Create(CategoriaCreateDto request)
    {
        var categoria = new Categoria
        {
            Nombre = request.Nombre.Trim(),
            Descripcion = request.Descripcion?.Trim(),
            Activo = true
        };

        _context.Categorias.Add(categoria);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = categoria.Id }, categoria);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult> Update(int id, CategoriaUpdateDto request)
    {
        var categoria = await _context.Categorias.FindAsync(id);

        if (categoria is null)
        {
            return NotFound(new { message = "Categoria no encontrada" });
        }

        categoria.Nombre = request.Nombre.Trim();
        categoria.Descripcion = request.Descripcion?.Trim();
        categoria.Activo = request.Activo;

        await _context.SaveChangesAsync();

        return Ok(new { message = "Categoria actualizada correctamente" });
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<ActionResult> Delete(int id)
    {
        var categoria = await _context.Categorias.FindAsync(id);

        if (categoria is null)
        {
            return NotFound(new { message = "Categoria no encontrada" });
        }

        categoria.Activo = false;
        await _context.SaveChangesAsync();

        return Ok(new { message = "Categoria desactivada correctamente" });
    }
}

