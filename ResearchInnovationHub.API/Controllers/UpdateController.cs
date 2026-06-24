using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.DTOs;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class UpdateController : ControllerBase
{
    private readonly AppDbContext _context;

    public UpdateController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("create")]
    public IActionResult CreateUpdate(UpdateProjectDto dto)
    {
        var update = new Update
        {
            ProjectId = dto.ProjectId,
            Description = dto.Description,
            ProgressPercentage = dto.ProgressPercentage,
            Date = DateTime.Now
        };

        _context.ProgressUpdates.Add(update);

        _context.SaveChanges();

        return Ok(update);
    }

    [HttpGet("project/{projectId}")]
    public IActionResult GetProjectUpdates(int projectId)
    {
        var updates = _context.ProgressUpdates
            .Where(u => u.ProjectId == projectId)
            .OrderByDescending(u => u.Date)
            .ToList();

        return Ok(updates);
    }
    [HttpGet("all")]
public IActionResult GetAllUpdates()
{
    return Ok(_context.ProgressUpdates.ToList());
}
}