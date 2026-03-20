using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.Models;
using ProfileBook.API.DTOs;

namespace ProfileBook.API.Services
{
    public class PostService : IPostService
    {
        private readonly ProfileBookDbContext _context;

        public PostService(ProfileBookDbContext context)
        {
            _context = context;
        }

        public async Task<Post> CreatePostAsync(int userId, CreatePostDto dto)
        {
            var post = new Post
            {
                UserId = userId,
                Content = dto.Content,
                ImageUrl = dto.ImageUrl,
                Status = "Pending",
                CreatedAt = DateTime.UtcNow
            };
            _context.Posts.Add(post);
            await _context.SaveChangesAsync();
            return post;
        }

        public async Task<IEnumerable<object>> GetApprovedPostsAsync(int? currentUserId = null)
        {
            return await _context.Posts
                .Include(p => p.User)
                .Where(p => p.Status == "Approved")
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new {
                    p.PostId,
                    p.Content,
                    p.ImageUrl,
                    p.CreatedAt,
                    Username = p.User != null ? p.User.Username : "Unknown User",
                    FullName = p.User != null ? p.User.FullName : "Unknown User",
                    LikeCount = _context.Likes.Count(l => l.PostId == p.PostId),
                    CommentCount = _context.Comments.Count(c => c.PostId == p.PostId),
                    IsLikedByCurrentUser = currentUserId.HasValue
                        && _context.Likes.Any(l => l.PostId == p.PostId && l.UserId == currentUserId.Value),
                    Comments = _context.Comments
                        .Where(c => c.PostId == p.PostId)
                        .OrderByDescending(c => c.CreatedAt)
                        .Select(c => new
                        {
                            c.CommentId,
                            c.Text,
                            c.CreatedAt,
                            Username = c.User != null ? c.User.Username : "Unknown User",
                            FullName = c.User != null ? c.User.FullName : "Unknown User"
                        })
                        .ToList()
                })
                .ToListAsync();
        }

        public async Task<IEnumerable<object>> GetMyPostsAsync(int userId)
        {
            return await _context.Posts
                .Where(p => p.UserId == userId)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new
                {
                    p.PostId,
                    p.Content,
                    p.ImageUrl,
                    p.Status,
                    p.CreatedAt
                })
                .ToListAsync();
        }

        public async Task<IEnumerable<object>> GetPendingPostsAsync()
        {
            return await _context.Posts
                .Include(p => p.User)
                .Where(p => p.Status == "Pending")
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new { 
                    p.PostId, 
                    p.Content, 
                    p.ImageUrl, 
                    p.CreatedAt, 
                    Username = p.User != null ? p.User.Username : "Unknown User",
                    FullName = p.User != null ? p.User.FullName : "Unknown User"
                })
                .ToListAsync();
        }

        public async Task<bool> UpdateStatusAsync(int id, string status)
        {
            var post = await _context.Posts.FindAsync(id);
            if (post == null) return false;
            
            post.Status = status;
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
