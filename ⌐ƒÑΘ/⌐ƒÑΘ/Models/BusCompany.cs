using System.ComponentModel.DataAnnotations;

namespace راحل.Models
{
    public class BusCompany
    {
        [Key]
        public int Id { get; set; }

        public required string CompanyName { get; set; }

        public required string Phone { get; set; }

        public string ? Address { get; set; }

        public ICollection<Bus> Buses { get; set; } = new List<Bus>();
    }
}
