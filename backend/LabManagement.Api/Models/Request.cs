namespace LabManagement.Api.Models
{
    public class Request
    {
        public int Id { get; set; }
        public string StudentName { get; set; } = string.Empty;
        public string StudentId { get; set; } = string.Empty;
        public string ItemOrLab { get; set; } = string.Empty;
        public int Quantity { get; set; } = 1;
        public string Date { get; set; } = string.Empty;
        public string TimeSlot { get; set; } = string.Empty;
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending"; // Pending, Approved, Rejected
        public string Type { get; set; } = "Equipment"; // Equipment or Lab
    }
}
