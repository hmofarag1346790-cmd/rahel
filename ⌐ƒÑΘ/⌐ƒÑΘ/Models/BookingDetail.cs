using Microsoft.EntityFrameworkCore.Metadata.Internal;
using System.ComponentModel.DataAnnotations.Schema;

namespace راحل.Models
{
    public class BookingDetail
    {
        public int Id { get; set; }
        public required string PhoneNumber { get; set; }
        public required string NationalNumber { get; set; }
        public required string FullName { get; set; }

        [ForeignKey("Booking")]
        public required int BookingId { get; set; }
        public required Booking Booking { get; set; }
    }
}
