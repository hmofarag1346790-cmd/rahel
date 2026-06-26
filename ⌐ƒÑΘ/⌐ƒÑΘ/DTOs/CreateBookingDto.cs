namespace راحل.DTOs
{
    public class CreateBookingDto
    {
        public required string FromStation { get; set; }
        public required string ToStation { get; set; }
        public string ? FromCity { get; set; }
        public string ? ToCity { get; set; }
        public DateTime DateOfGoing { get; set; }
        public bool IsRoundTrip { get; set; }
        public int PassengerCount { get; set; }
        public DateTime ? ReturnDate { get; set; }

    }
}
