using Microsoft.CodeAnalysis.Operations;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace راحل.Models
{
    [Index(nameof(VehicleNumber), IsUnique = true)]   
    public class Bus : Transportation
    {
       
        public int BusCompanyId { get; set; }

        public required BusCompany  busCompany { get; set; }
    }
}
