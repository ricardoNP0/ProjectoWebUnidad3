namespace ProyectoWEB3.DTOs.Auth;

public class RegisterRequestDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public string Nombre { get; set; } = string.Empty;

    [System.ComponentModel.DataAnnotations.Required]
    public string Apellido { get; set; } = string.Empty;

    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.EmailAddress]
    public string Email { get; set; } = string.Empty;

    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.MinLength(6)]
    public string Password { get; set; } = string.Empty;
}
