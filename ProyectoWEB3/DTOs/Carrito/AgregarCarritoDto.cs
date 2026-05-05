namespace ProyectoWEB3.DTOs.Carrito;

public class AgregarCarritoDto
{
    [System.ComponentModel.DataAnnotations.Range(1, int.MaxValue)]
    public int ProductoId { get; set; }

    [System.ComponentModel.DataAnnotations.Range(1, int.MaxValue)]
    public int Cantidad { get; set; }
}
