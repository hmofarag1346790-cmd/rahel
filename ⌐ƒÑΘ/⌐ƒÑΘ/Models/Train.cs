using System.ComponentModel.DataAnnotations;

namespace راحل.Models
{
    public class Train : Transportation
    {
        public required string TrainType { get; set; }
       
    }
}
