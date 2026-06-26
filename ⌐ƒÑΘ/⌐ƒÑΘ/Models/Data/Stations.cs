namespace راحل.Models.Data
{
    public class Stations
    {
        public int Id { get; set; }

        public required string StationName { get; set; }
        public int StopOrder { get; set; }
        public DateTime ArrivalTime { get; set; }

    
        public int TripId { get; set; }
        public required Trip Trip { get; set; }
    }
}
