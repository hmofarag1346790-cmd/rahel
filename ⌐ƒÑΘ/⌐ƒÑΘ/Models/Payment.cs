using System.ComponentModel.DataAnnotations;

namespace راحل.Models
{
    public class Payment
    {
        [Key]
        public required int Id { get; set; }

        public int BookingId { get; set; }

        public required Booking Booking { get; set; }

        public required decimal Amount { get; set; }

        public required string PaymentMethod { get; set; }

        public DateTime PaymentDate { get; set; }
        public required string WalletNumber { get; set; }
        public required string ReceiptImagePath { get; set; }
        public string Status { get; set; } = "Pending";
    }
}