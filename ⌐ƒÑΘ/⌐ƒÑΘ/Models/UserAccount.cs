using System.ComponentModel.DataAnnotations;

namespace راحل.Models
{
    
    public class UserAccount
    {
        [Key]
        public int Id { get; set; }
        public required string Email { get; set; }
        public required string Password { get; set; }
        public required string Role { get; set; } // "Admin", "Passenger", "Driver"        public Passenger? passenger { get; set; }
        public Driver? driver { get; set; }
    }
}
