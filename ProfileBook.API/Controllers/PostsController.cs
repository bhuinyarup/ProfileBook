using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProfileBook.API.Services;
using ProfileBook.API.DTOs;
using System.Security.Claims;

namespace ProfileBook.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PostsController : ControllerBase
    {
        private readonly IPostService _postService;

        public PostsController(IPostService postService)
        {
            _postService = postService;
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreatePost(CreatePostDto dto)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim)) return Unauthorized("Invalid token.");

            var post = await _postService.CreatePostAsync(int.Parse(userIdClaim), dto);
            return Ok(new { message = "Post submitted for approval.", post });
        }

        [HttpGet("approved")]
        public async Task<IActionResult> GetApprovedPosts()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            int? currentUserId = int.TryParse(userIdClaim, out var parsedUserId) ? parsedUserId : null;

            return Ok(await _postService.GetApprovedPostsAsync(currentUserId));
        }

        [Authorize]
        [HttpGet("mine")]
        public async Task<IActionResult> GetMyPosts()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim)) return Unauthorized("Invalid token.");

            return Ok(await _postService.GetMyPostsAsync(int.Parse(userIdClaim)));
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("pending")]
        public async Task<IActionResult> GetPendingPosts()
        {
            return Ok(await _postService.GetPendingPostsAsync());
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdatePostStatus(int id, UpdatePostStatusDto dto)
        {
            var success = await _postService.UpdateStatusAsync(id, dto.Status);
            if (!success) return NotFound("Post not found or invalid status.");
            return Ok(new { message = $"Post {dto.Status.ToLower()} successfully." });
        }

        // ... Other methods (Delete, Mine) follow the same pattern
    }
}
