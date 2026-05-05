namespace ProyectoWEB3.DTOs.Pedidos;

public class CrearPedidoDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public string DireccionEnvio { get; set; } = string.Empty;

    [System.ComponentModel.DataAnnotations.Required]
    public string TelefonoContacto { get; set; } = string.Empty;
}
