using Microsoft.AspNetCore.Http;

namespace راحل.DTOs
{
    public class ConfirmBookingDto
    {
        public required string PassengerName { get; set; }
        public required string NationalId { get; set; }
        public required string PaymentMethod { get; set; } 
        public required string PhoneNumber { get; set; }

        public required string WalletNumber { get; set; }

        public required IFormFile ReceiptImage { get; set; }

        public string ? CardNumber { get; set; }  
        public string ? ExpiryMonthYear { get; set; } 
        public string ? CVV { get; set; }
    }
}
