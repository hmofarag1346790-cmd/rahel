using System.ComponentModel.DataAnnotations.Schema;

namespace راحل.Models
{
    public class TrainCar
    {
        public int Id { get; set; }

        public required string CarNumber { get; set; } 
        public required string CarClass { get; set; }

        [ForeignKey("Train")]
        public int TrainId { get; set; }
        public required Train train { get; set; }
    }
}
