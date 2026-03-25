using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.DTOs
{
    public class CreateCommentDto
    {
        [Required]
        public int PostId { get; set; }

        [Required]
        [MinLength(2)]
        [MaxLength(500)]
        public string Text { get; set; } = string.Empty;
    }
}
