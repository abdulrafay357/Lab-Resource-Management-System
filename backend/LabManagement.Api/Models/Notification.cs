namespace LabManagement.Api.Models
{
    public class Notification
    {
        public int Id { get; set; }
        public string To { get; set; } = string.Empty; // User name or "Admin"
        public string Title { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Time { get; set; } = string.Empty;
        public bool IsRead { get; set; } = false;
    }
}
