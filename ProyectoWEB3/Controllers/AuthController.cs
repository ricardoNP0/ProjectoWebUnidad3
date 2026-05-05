using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProyectoWEB3.Data;
using ProyectoWEB3.DTOs.Auth;
using ProyectoWEB3.Models;
using ProyectoWEB3.Services;

namespace ProyectoWEB3.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly PasswordService _passwordService;
    private readonly TokenService _tokenService;

    public AuthController(AppDbContext context, PasswordService passwordService, TokenService tokenService)
    {
        _context = context;
        _passwordService = passwordService;
        _tokenService = tokenService;
    }

    [HttpPost("register")]
    public async Task<ActionResult> Register(RegisterRequestDto request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var exists = await _context.Usuarios.AnyAsync(usuario => usuario.Email == email);

        if (exists)
        {
            return BadRequest(new { message = "El email ya esta registrado" });
        }

        var usuario = new Usuario
        {
            Nombre = request.Nombre.Trim(),
            Apellido = request.Apellido.Trim(),
            Email = email,
            PasswordHash = _passwordService.HashPassword(request.Password),
            RolId = 2,
            FechaRegistro = DateTime.UtcNow,
            Activo = true,
            Carrito = new Carrito
            {
                FechaCreacion = DateTime.UtcNow,
                Activo = true
            }
        };

        _context.Usuarios.Add(usuario);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Usuario registrado correctamente", usuario.Id });
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponseDto>> Login(LoginRequestDto request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var usuario = await _context.Usuarios
            .Include(item => item.Rol)
            .FirstOrDefaultAsync(item => item.Email == email && item.Activo);

        if (usuario is null || !_passwordService.VerifyPassword(request.Password, usuario.PasswordHash))
        {
            return Unauthorized(new { message = "Email o contrasena incorrectos" });
        }

        var token = _tokenService.CreateToken(usuario);

        return Ok(new AuthResponseDto
        {
            Token = token,
            IdUsuario = usuario.Id,
            Nombre = usuario.Nombre,
            Email = usuario.Email,
            Rol = usuario.Rol?.Nombre ?? "Cliente"
        });
    }

    [Authorize]
    [HttpGet("perfil")]
    public async Task<ActionResult> Perfil()
    {
        var userId = GetUserId();
        var usuario = await _context.Usuarios
            .Include(item => item.Rol)
            .Where(item => item.Id == userId && item.Activo)
            .Select(item => new
            {
                item.Id,
                item.Nombre,
                item.Apellido,
                item.Email,
                Rol = item.Rol != null ? item.Rol.Nombre : "Cliente",
                item.FechaRegistro
            })
            .FirstOrDefaultAsync();

        if (usuario is null)
        {
            return NotFound(new { message = "Usuario no encontrado" });
        }

        return Ok(usuario);
    }

    private int GetUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(userId, out var id) ? id : 0;
    }
}

