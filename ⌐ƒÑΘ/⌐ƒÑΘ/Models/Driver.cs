using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace راحل.Models
{
    public class Driver
    {
        internal Car car;

        [Key]
        public int Id { get; set; }

        public required string Name { get; set; }

        public required string Phone { get; set; }
        public required string NationalNumber { get; set; }

        public required string DriverLicensePath { get; set; }
        public required string CarLicensePath { get; set; }
        public required string CriminalRecordPath { get; set; }
        public required string PersonalIdCardImagePath { get; set; }

        public required string CarBrand_and_type { get; set; }             


        [ForeignKey("UserAccount")]
        public int UserAccountId { get; set; }
        public required UserAccount userAccount { get; set; }
    }
}
