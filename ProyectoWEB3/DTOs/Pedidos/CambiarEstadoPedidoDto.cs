namespace ProyectoWEB3.DTOs.Pedidos;

public class CambiarEstadoPedidoDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public string Estado { get; set; } = string.Empty;
}
