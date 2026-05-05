using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Data;
using ProyectoWEB3.DTOs.Productos;
using ProyectoWEB3.Models;

namespace ProyectoWEB3.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductosController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProductosController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult> GetAll()
    {
        var productos = await ProductQuery()
            .Where(item => item.Activo)
            .OrderBy(item => item.Nombre)
            .Select(item => ToResponse(item))
            .ToListAsync();

        return Ok(productos);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult> GetById(int id)
    {
        var producto = await ProductQuery()
            .Where(item => item.Id == id && item.Activo)
            .Select(item => ToResponse(item))
            .FirstOrDefaultAsync();

        return producto is null ? NotFound(new { message = "Producto no encontrado" }) : Ok(producto);
    }

    [HttpGet("buscar")]
    public async Task<ActionResult> Buscar([FromQuery] string texto)
    {
        texto = texto.Trim();

        var productos = await ProductQuery()
            .Where(item => item.Activo && item.Nombre.Contains(texto))
            .OrderBy(item => item.Nombre)
            .Select(item => ToResponse(item))
            .ToListAsync();

        return Ok(productos);
    }

    [HttpGet("categoria/{categoriaId:int}")]
    public async Task<ActionResult> PorCategoria(int categoriaId)
    {
        var productos = await ProductQuery()
            .Where(item => item.Activo && item.CategoriaId == categoriaId)
            .OrderBy(item => item.Nombre)
            .Select(item => ToResponse(item))
            .ToListAsync();

        return Ok(productos);
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult> Create(ProductoCreateDto request)
    {
        var categoriaExists = await _context.Categorias.AnyAsync(item => item.Id == request.CategoriaId && item.Activo);

        if (!categoriaExists)
        {
            return BadRequest(new { message = "La categoria no existe o esta desactivada" });
        }

        var producto = new Producto
        {
            Nombre = request.Nombre.Trim(),
            Descripcion = request.Descripcion?.Trim(),
            Precio = request.Precio,
            Stock = request.Stock,
            ImagenUrl = request.ImagenUrl?.Trim(),
            CategoriaId = request.CategoriaId,
            Activo = true,
            FechaCreacion = DateTime.UtcNow
        };

        _context.Productos.Add(producto);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = producto.Id }, new { producto.Id });
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult> Update(int id, ProductoUpdateDto request)
    {
        var producto = await _context.Productos.FindAsync(id);

        if (producto is null)
        {
            return NotFound(new { message = "Producto no encontrado" });
        }

        var categoriaExists = await _context.Categorias.AnyAsync(item => item.Id == request.CategoriaId && item.Activo);

        if (!categoriaExists)
        {
            return BadRequest(new { message = "La categoria no existe o esta desactivada" });
        }

        producto.Nombre = request.Nombre.Trim();
        producto.Descripcion = request.Descripcion?.Trim();
        producto.Precio = request.Precio;
        producto.Stock = request.Stock;
        producto.ImagenUrl = request.ImagenUrl?.Trim();
        producto.CategoriaId = request.CategoriaId;
        producto.Activo = request.Activo;

        await _context.SaveChangesAsync();

        return Ok(new { message = "Producto actualizado correctamente" });
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<ActionResult> Delete(int id)
    {
        var producto = await _context.Productos.FindAsync(id);

        if (producto is null)
        {
            return NotFound(new { message = "Producto no encontrado" });
        }

        producto.Activo = false;
        await _context.SaveChangesAsync();

        return Ok(new { message = "Producto desactivado correctamente" });
    }

    private IQueryable<Producto> ProductQuery()
    {
        return _context.Productos
            .AsNoTracking()
            .Include(item => item.Categoria);
    }

    private static ProductoResponseDto ToResponse(Producto producto)
    {
        return new ProductoResponseDto
        {
            Id = producto.Id,
            Nombre = producto.Nombre,
            Descripcion = producto.Descripcion,
            Precio = producto.Precio,
            Stock = producto.Stock,
            ImagenUrl = producto.ImagenUrl,
            CategoriaId = producto.CategoriaId,
            Categoria = producto.Categoria?.Nombre ?? string.Empty
        };
    }
}

