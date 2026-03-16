using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.DTOs
{
    public class UpdatePostStatusDto
    {
        [Required]
        public string Status { get; set; } = string.Empty;
    }
}