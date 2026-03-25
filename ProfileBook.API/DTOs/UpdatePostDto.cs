using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.DTOs
{
    public class UpdatePostDto
    {
        [Required]
        [MinLength(10)]
        [MaxLength(1000)]
        public string Content { get; set; } = string.Empty;

        [Url]
        public string? ImageUrl { get; set; }
    }
}
