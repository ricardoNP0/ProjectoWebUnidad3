namespace ProyectoWEB3.DTOs.Productos;

public class ProductoUpdateDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public string Nombre { get; set; } = string.Empty;
    public string? Descripcion { get; set; }

    [System.ComponentModel.DataAnnotations.Range(0.01, double.MaxValue)]
    public decimal Precio { get; set; }

    [System.ComponentModel.DataAnnotations.Range(0, int.MaxValue)]
    public int Stock { get; set; }
    public string? ImagenUrl { get; set; }

    [System.ComponentModel.DataAnnotations.Range(1, int.MaxValue)]
    public int CategoriaId { get; set; }
    public bool Activo { get; set; } = true;
}
