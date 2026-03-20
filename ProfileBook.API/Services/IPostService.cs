using ProfileBook.API.Models;
using ProfileBook.API.DTOs;

namespace ProfileBook.API.Services
{
    public interface IPostService
    {
        Task<Post> CreatePostAsync(int userId, CreatePostDto dto);
        Task<IEnumerable<object>> GetApprovedPostsAsync(int? currentUserId = null);
        Task<IEnumerable<object>> GetMyPostsAsync(int userId);
        Task<IEnumerable<object>> GetPendingPostsAsync();
        Task<bool> UpdateStatusAsync(int id, string status);
    }
}
