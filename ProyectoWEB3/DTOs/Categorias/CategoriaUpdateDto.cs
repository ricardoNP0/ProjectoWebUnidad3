namespace ProyectoWEB3.DTOs.Categorias;

public class CategoriaUpdateDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public string Nombre { get; set; } = string.Empty;
    public string? Descripcion { get; set; }
    public bool Activo { get; set; } = true;
}
