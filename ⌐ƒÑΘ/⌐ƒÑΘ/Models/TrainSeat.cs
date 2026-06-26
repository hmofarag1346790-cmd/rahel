using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace راحل.Models
{
    public class TrainSeat
    {
        [Key]
        public int Id { get; set; }

        public required string SeatNumber { get; set; }
        public bool IsBooked { get; set; } = false;

        [ForeignKey("TrainCar")]
        public int TraincarId { get; set; }
        public required TrainCar trainCar { get; set; }
    }
}
