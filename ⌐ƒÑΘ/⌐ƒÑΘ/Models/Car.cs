using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace راحل.Models
{
    [Index(nameof(CarPlate), IsUnique = true)] // التعديل
    public class Car : Transportation
    {
        public required string CarModel { get; set; }

        public required string  CarPlate { get; set; }
         
        [ForeignKey ("driver")]
        public int ? driverId  { get; set; }

        public Driver ? driver { get; set; }
    }
}
