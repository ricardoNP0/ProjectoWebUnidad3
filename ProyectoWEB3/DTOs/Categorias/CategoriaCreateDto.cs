namespace ProyectoWEB3.DTOs.Categorias;

public class CategoriaCreateDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public string Nombre { get; set; } = string.Empty;
    public string? Descripcion { get; set; }
}
