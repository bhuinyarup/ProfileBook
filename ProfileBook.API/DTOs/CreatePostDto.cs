using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.DTOs
{
    public class CreatePostDto
    {
        [Required]
        public string Content { get; set; } = string.Empty;

        public string? ImageUrl { get; set; }
    }
}