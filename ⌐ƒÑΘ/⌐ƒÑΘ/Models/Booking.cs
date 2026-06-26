using System.ComponentModel.DataAnnotations;

namespace راحل.Models
{
    public class Booking

    {
        [Key]
        public int Id { get; set; }
        [Required]
        public int PassengerId { get; set; }


        public int TransportationId { get; set; }

        public DateTime BookingDate { get; set; }

        public required Passenger passenger { get; set; }

        public required Transportation transportation { get; set; }
        public string ? Status { get; set; } 
        public bool? IsRoundTrip { get; set; }

        public ICollection<Payment> Payments { get; set; } = new List<Payment>();
        public ICollection<BookingDetail> bookingDetails { get; set; } = new List<BookingDetail>();
    }
}

