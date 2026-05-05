namespace ProyectoWEB3.Models;

public class Pedido
{
    public int Id { get; set; }
    public int UsuarioId { get; set; }
    public Usuario? Usuario { get; set; }
    public DateTime FechaPedido { get; set; } = DateTime.UtcNow;
    public string Estado { get; set; } = "Pendiente";
    public decimal Total { get; set; }
    public string DireccionEnvio { get; set; } = string.Empty;
    public string TelefonoContacto { get; set; } = string.Empty;

    public ICollection<PedidoDetalle> Detalles { get; set; } = new List<PedidoDetalle>();
}

