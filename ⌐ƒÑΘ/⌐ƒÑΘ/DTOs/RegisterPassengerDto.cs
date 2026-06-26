using System.ComponentModel.DataAnnotations;

namespace راحل.DTOs
{
    public class RegisterPassengerDto
    {
        [Required, EmailAddress]
        public required string Email { get; set; }

        [Required, MinLength(6)]
        public required string Password { get; set; }

        [Required, Compare("Password")]
        public required string ConfirmPassword { get; set; }

        [Required, StringLength(14, MinimumLength = 14)] // الرقم القومي في مصر 14 رقم
        public required string NationalId { get; set; }

        public required string Name { get; set; }
    }
}