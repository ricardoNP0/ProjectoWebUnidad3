namespace ProyectoWEB3.Models;

public class Usuario
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Apellido { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public int RolId { get; set; }
    public Rol? Rol { get; set; }
    public DateTime FechaRegistro { get; set; } = DateTime.UtcNow;
    public bool Activo { get; set; } = true;

    public Carrito? Carrito { get; set; }
    public ICollection<Pedido> Pedidos { get; set; } = new List<Pedido>();
    public ICollection<DireccionEnvio> DireccionesEnvio { get; set; } = new List<DireccionEnvio>();
}
