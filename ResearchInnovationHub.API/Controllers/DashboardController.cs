using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.DTOs;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _context;

    public DashboardController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("stats")]
    public IActionResult GetStats()
    {
        var stats = new DashboardStatsDto
        {
            TotalUsers = _context.Users.Count(),
            TotalProjects = _context.Projects.Count(),
            TotalMembers = _context.ProjectMembers.Count(),
            TotalFeedbacks = _context.Feedbacks.Count(),
            TotalMessages = _context.ChatMessages.Count()
        };

        return Ok(stats);
    }
}