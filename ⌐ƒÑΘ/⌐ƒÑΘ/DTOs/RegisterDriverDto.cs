using Microsoft.AspNetCore.Http;

namespace راحل.DTOs
{
    public class RegisterDriverDto
    {
        public required string Email { get; set; } 
        public required string Password { get; set; }
        public required string Name { get; set; } 
        public required string LicenseNumber { get; set; } 
        public required string CarModel { get; set; }
        public required IFormFile DriverLicense { get; set; }
        public required IFormFile CarLicense { get; set; }
        public required IFormFile CriminalRecord { get; set; }
        public required IFormFile PersonalIdCardImage { get; set; }
    }
}
