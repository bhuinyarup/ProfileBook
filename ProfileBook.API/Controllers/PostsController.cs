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
    public class PostsController : ControllerBase
    {
        private readonly ProfileBookDbContext _context;

        public PostsController(ProfileBookDbContext context)
        {
            _context = context;
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreatePost(CreatePostDto dto)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized("Invalid token.");
            }

            var post = new Post
            {
                UserId = int.Parse(userIdClaim),
                Content = dto.Content,
                ImageUrl = dto.ImageUrl,
                Status = "Pending",
                CreatedAt = DateTime.UtcNow
            };

            _context.Posts.Add(post);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Post submitted for approval.",
                post
            });
        }

        [HttpGet("approved")]
        public async Task<IActionResult> GetApprovedPosts()
        {
            var posts = await _context.Posts
                .Include(p => p.User)
                .Where(p => p.Status == "Approved")
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new
                {
                    p.PostId,
                    p.Content,
                    p.ImageUrl,
                    p.Status,
                    p.CreatedAt,
                    User = p.User == null ? null : new
                    {
                        p.User.UserId,
                        p.User.Username,
                        p.User.FullName,
                        p.User.ProfileImageUrl
                    }
                })
                .ToListAsync();

            return Ok(posts);
        }

        [Authorize]
        [HttpGet("mine")]
        public async Task<IActionResult> GetMyPosts()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized("Invalid token.");
            }

            int userId = int.Parse(userIdClaim);

            var posts = await _context.Posts
                .Where(p => p.UserId == userId)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();

            return Ok(posts);
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("pending")]
        public async Task<IActionResult> GetPendingPosts()
        {
            var posts = await _context.Posts
                .Include(p => p.User)
                .Where(p => p.Status == "Pending")
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new
                {
                    p.PostId,
                    p.Content,
                    p.ImageUrl,
                    p.Status,
                    p.CreatedAt,
                    User = p.User == null ? null : new
                    {
                        p.User.UserId,
                        p.User.Username,
                        p.User.FullName,
                        p.User.Email
                    }
                })
                .ToListAsync();

            return Ok(posts);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdatePostStatus(int id, UpdatePostStatusDto dto)
        {
            var post = await _context.Posts.FindAsync(id);

            if (post == null)
            {
                return NotFound("Post not found.");
            }

            if (dto.Status != "Approved" && dto.Status != "Rejected")
            {
                return BadRequest("Status must be Approved or Rejected.");
            }

            post.Status = dto.Status;
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = $"Post {dto.Status.ToLower()} successfully.",
                post
            });
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePost(int id)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;

            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized("Invalid token.");
            }

            int userId = int.Parse(userIdClaim);

            var post = await _context.Posts.FindAsync(id);

            if (post == null)
            {
                return NotFound("Post not found.");
            }

            if (post.UserId != userId && userRole != "Admin")
            {
                return Forbid();
            }

            _context.Posts.Remove(post);
            await _context.SaveChangesAsync();

            return Ok("Post deleted successfully.");
        }
    }
}