using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace راحل.Models

{
    public class Passenger
    {
        [Key]
        public int Id { get; set; }

        public required string Name { get; set; }

        public required string NationalId { get; set; } 
        public ICollection<Booking> Bookings { get; set; } = new List<Booking>();

        [ForeignKey("UserAccount")]
        public int UserAccountId { get; set; }
        public required UserAccount userAccount { get; set; }
    }
}

