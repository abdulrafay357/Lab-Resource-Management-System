namespace LabManagement.Api.Models
{
    public class Maintenance
    {
        public int Id { get; set; }
        public string EquipmentName { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending"; // Pending, In Progress, Completed
        public string ScheduledDate { get; set; } = string.Empty;
        public string Technician { get; set; } = string.Empty;
    }
}
