namespace LabManagement.Api.Models
{
    public class Equipment
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public string Status { get; set; } = "Available"; // Available, Maintenance, In Use
    }
}
