using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProfileBook.API.Data;
using ProfileBook.API.Models;
using System.Security.Claims;

namespace ProfileBook.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LikesController : ControllerBase
    {
        private readonly ProfileBookDbContext _context;

        public LikesController(ProfileBookDbContext context)
        {
            _context = context;
        }

        [Authorize]
        [HttpPost("toggle/{postId}")]
        public async Task<IActionResult> ToggleLike(int postId)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim))
                return Unauthorized("Invalid token.");

            int userId = int.Parse(userIdClaim);

            var post = await _context.Posts.FirstOrDefaultAsync(p => p.PostId == postId && p.Status == "Approved");
            if (post == null)
                return NotFound("Approved post not found.");

            var existingLike = await _context.Likes
                .FirstOrDefaultAsync(l => l.PostId == postId && l.UserId == userId);

            if (existingLike != null)
            {
                _context.Likes.Remove(existingLike);
                await _context.SaveChangesAsync();
                var likeCount = await _context.Likes.CountAsync(l => l.PostId == postId);
                return Ok(new { message = "Post unliked.", isLiked = false, likeCount });
            }

            var like = new Like
            {
                PostId = postId,
                UserId = userId
            };

            _context.Likes.Add(like);
            await _context.SaveChangesAsync();

            var updatedLikeCount = await _context.Likes.CountAsync(l => l.PostId == postId);
            return Ok(new { message = "Post liked.", isLiked = true, likeCount = updatedLikeCount });
        }

        [HttpGet("post/{postId}/count")]
        public async Task<IActionResult> GetLikeCount(int postId)
        {
            var count = await _context.Likes.CountAsync(l => l.PostId == postId);
            return Ok(new { postId, likeCount = count });
        }
    }
}
