using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ProfileBook.API.Models
{
    public class Report
    {
        [Key]
        public int ReportId { get; set; }

        [Required]
        public int ReportedUserId { get; set; }

        [Required]
        public int ReportingUserId { get; set; }

        [ForeignKey("ReportedUserId")]
        public User? ReportedUser { get; set; }

        [ForeignKey("ReportingUserId")]
        public User? ReportingUser { get; set; }

        [Required]
        public string Reason { get; set; } = string.Empty;

        public string Status { get; set; } = "Pending";

        public DateTime TimeStamp { get; set; } = DateTime.UtcNow;
    }
}