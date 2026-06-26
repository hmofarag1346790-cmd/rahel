using System.ComponentModel.DataAnnotations;
using راحل.Models.Data;

namespace راحل.Models
{
    public abstract class Transportation
    {
        [Key]
        public int Id { get; set; }

        public required string From { get; set; }

        public required string To { get; set; }

        public DateTime Date { get; set; }

        public required decimal Price { get; set; }

        public int Capacity { get; set; }
        public required string VehicleNumber { get; set; } 
        public required string VehicleType { get; set; }
        public required string DepartureTime { get; set; }

        public List<Trip> Trips { get; set; } = new List<Trip>();
        public ICollection<Booking> Bookings { get; set; } = new List<Booking>();
    }
}
