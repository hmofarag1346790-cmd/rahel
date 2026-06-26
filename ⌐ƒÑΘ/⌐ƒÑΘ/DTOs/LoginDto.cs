namespace راحل.DTOs
{
    public class LoginDto
    {
        public required string Email { get; set; } // أو ممكن تخليها Username / NationalId
        public required string Password { get; set; }
        public string? NationalId { get; set; }
    }
}
