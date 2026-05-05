namespace ProyectoWEB3.Models;

public class Carrito
{
    public int Id { get; set; }
    public int UsuarioId { get; set; }
    public Usuario? Usuario { get; set; }
    public DateTime FechaCreacion { get; set; } = DateTime.UtcNow;
    public bool Activo { get; set; } = true;

    public ICollection<CarritoDetalle> Detalles { get; set; } = new List<CarritoDetalle>();
}

