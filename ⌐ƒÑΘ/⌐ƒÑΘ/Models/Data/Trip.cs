using System.ComponentModel.DataAnnotations.Schema;

namespace راحل.Models.Data
{
    public class Trip
    {
        public int Id { get; set; }

        public required string StartStation { get; set; }
        public required string EndStation { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal Price { get; set; }


        public int TransportationId { get; set; }
        public required Transportation Transportation { get; set; }
        public List<Stations> TripStop { get; set; } = new List<Stations>();
    }
}
