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
    public class ReportsController : ControllerBase
    {
        private readonly ProfileBookDbContext _context;

        public ReportsController(ProfileBookDbContext context)
        {
            _context = context;
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateReport(CreateReportDto dto)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(userIdClaim))
                return Unauthorized("Invalid token.");

            int reportingUserId = int.Parse(userIdClaim);

            if (reportingUserId == dto.ReportedUserId)
                return BadRequest("You cannot report yourself.");

            var reportedUser = await _context.Users.FindAsync(dto.ReportedUserId);
            if (reportedUser == null)
                return NotFound("Reported user not found.");

            var report = new Report
            {
                ReportedUserId = dto.ReportedUserId,
                ReportingUserId = reportingUserId,
                Reason = dto.Reason,
                Status = "Pending",
                TimeStamp = DateTime.UtcNow
            };

            _context.Reports.Add(report);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "User reported successfully.",
                report
            });
        }

        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetAllReports()
        {
            var reports = await _context.Reports
                .Include(r => r.ReportedUser)
                .Include(r => r.ReportingUser)
                .OrderByDescending(r => r.TimeStamp)
                .Select(r => new
                {
                    r.ReportId,
                    r.Reason,
                    r.Status,
                    r.TimeStamp,
                    ReportedUser = r.ReportedUser == null ? null : new
                    {
                        r.ReportedUser.UserId,
                        r.ReportedUser.Username,
                        r.ReportedUser.FullName,
                        r.ReportedUser.Email
                    },
                    ReportingUser = r.ReportingUser == null ? null : new
                    {
                        r.ReportingUser.UserId,
                        r.ReportingUser.Username,
                        r.ReportingUser.FullName,
                        r.ReportingUser.Email
                    }
                })
                .ToListAsync();

            return Ok(reports);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/resolve")]
        public async Task<IActionResult> ResolveReport(int id)
        {
            var report = await _context.Reports.FindAsync(id);

            if (report == null)
                return NotFound("Report not found.");

            report.Status = "Resolved";
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Report resolved successfully.",
                report
            });
        }
    }
}