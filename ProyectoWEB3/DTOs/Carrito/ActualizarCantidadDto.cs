namespace ProyectoWEB3.DTOs.Carrito;

public class ActualizarCantidadDto
{
    [System.ComponentModel.DataAnnotations.Range(1, int.MaxValue)]
    public int Cantidad { get; set; }
}
