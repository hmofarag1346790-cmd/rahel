using Microsoft.EntityFrameworkCore;

namespace راحل.Models
{
    
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Passenger> Passengers { get; set; }

        public DbSet<Driver> Drivers { get; set; }

        public DbSet<Bus> Buses { get; set; }

        private DbSet<Train> trains;

        public DbSet<Train> GetTrains()
        {
            return trains;
        }

        public void SetTrains(DbSet<Train> value)
        {
            trains = value;
        }

        public DbSet<Car> Cars { get; set; }

        public DbSet<Booking> Bookings { get; set; }

        public DbSet<Payment> Payments { get; set; }

        public DbSet<BookingDetail> BookingDetails { get; set; }
        public DbSet<BusCompany> BusCompanys { get; set; }

        public DbSet<Transportation> Transportations { get; set; }
        public DbSet<UserAccount> UserAccounts { get; set; }
        public DbSet<Train> Trains { get; set; }
        public DbSet<TrainCar> TrainCars { get; set; }
        public DbSet<TrainSeat> TrainSeat { get; set; }


    } 
}


