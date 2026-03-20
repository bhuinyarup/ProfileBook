using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.DTOs;
using ProfileBook.API.Models;
using System.Security.Claims;

namespace ProfileBook.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CommentsController : ControllerBase
    {
        private readonly ProfileBookDbContext _context;

        public CommentsController(ProfileBookDbContext context)
        {
            _context = context;
        }

        [HttpGet("post/{postId}")]
        public async Task<IActionResult> GetCommentsForPost(int postId)
        {
            var postExists = await _context.Posts.AnyAsync(p => p.PostId == postId && p.Status == "Approved");
            if (!postExists)
            {
                return NotFound("Approved post not found.");
            }

            var comments = await _context.Comments
                .Where(c => c.PostId == postId)
                .Include(c => c.User)
                .OrderByDescending(c => c.CreatedAt)
                .Select(c => new
                {
                    c.CommentId,
                    c.PostId,
                    c.Text,
                    c.CreatedAt,
                    Username = c.User != null ? c.User.Username : "Unknown User",
                    FullName = c.User != null ? c.User.FullName : "Unknown User"
                })
                .ToListAsync();

            return Ok(comments);
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateComment(CreateCommentDto dto)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdClaim, out var userId))
            {
                return Unauthorized("Invalid token.");
            }

            if (string.IsNullOrWhiteSpace(dto.Text))
            {
                return BadRequest("Comment text is required.");
            }

            var post = await _context.Posts.FirstOrDefaultAsync(p => p.PostId == dto.PostId && p.Status == "Approved");
            if (post == null)
            {
                return NotFound("Approved post not found.");
            }

            var user = await _context.Users.FindAsync(userId);
            if (user == null)
            {
                return Unauthorized("User not found.");
            }

            var comment = new Comment
            {
                PostId = dto.PostId,
                UserId = userId,
                Text = dto.Text.Trim(),
                CreatedAt = DateTime.UtcNow
            };

            _context.Comments.Add(comment);
            await _context.SaveChangesAsync();

            var commentCount = await _context.Comments.CountAsync(c => c.PostId == dto.PostId);

            return Ok(new
            {
                message = "Comment added successfully.",
                commentCount,
                comment = new
                {
                    comment.CommentId,
                    comment.PostId,
                    comment.Text,
                    comment.CreatedAt,
                    user.Username,
                    user.FullName
                }
            });
        }
    }
}
