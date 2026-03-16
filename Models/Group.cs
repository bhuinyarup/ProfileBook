using System.ComponentModel.DataAnnotations;

namespace ProfileBook.API.Models
{
    public class Group
    {
        [Key]
        public int GroupId { get; set; }

        [Required]
        public string GroupName { get; set; } = string.Empty;

        public int CreatedByAdminId { get; set; }

        public ICollection<GroupMember>? GroupMembers { get; set; }
    }
}