namespace ProyectoWEB3.Models;

public class DireccionEnvio
{
    public int Id { get; set; }
    public int UsuarioId { get; set; }
    public Usuario? Usuario { get; set; }
    public string Direccion { get; set; } = string.Empty;
    public string TelefonoContacto { get; set; } = string.Empty;
    public DateTime UltimoUso { get; set; } = DateTime.UtcNow;
    public bool Activa { get; set; } = true;
}
