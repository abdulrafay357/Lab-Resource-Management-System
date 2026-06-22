using Microsoft.EntityFrameworkCore;
using LabManagement.Api.Models;

namespace LabManagement.Api.Data
{
    public class ApiDbContext : DbContext
    {
        public ApiDbContext(DbContextOptions<ApiDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Equipment> Equipments { get; set; }
        public DbSet<Request> Requests { get; set; }
        public DbSet<Maintenance> Maintenances { get; set; }
        public DbSet<Notification> Notifications { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            // Seed Admin User
            modelBuilder.Entity<User>().HasData(new User { 
                Id = 1, 
                Name = "Admin", 
                Email = "admin12@gmail.com", 
                Password = "admin12", 
                Role = "Admin" 
            });
        }
    }
}
