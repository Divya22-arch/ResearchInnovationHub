using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.DTOs;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class FeedbackController : ControllerBase
{
    private readonly AppDbContext _context;

    public FeedbackController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("create")]
    public IActionResult CreateFeedback(CreateFeedbackDto dto)
    {
        var feedback = new Feedback
        {
            ProjectId = dto.ProjectId,
            UserId = dto.UserId,
            Comments = dto.Comments,
            Rating = dto.Rating
        };

        _context.Feedbacks.Add(feedback);

        _context.SaveChanges();

        return Ok(feedback);
    }

    [HttpGet("project/{projectId}")]
    public IActionResult GetProjectFeedbacks(int projectId)
    {
        var feedbacks = _context.Feedbacks
            .Where(f => f.ProjectId == projectId)
            .ToList();

        return Ok(feedbacks);
    }
    [HttpGet("all")]
public IActionResult GetAllFeedbacks()
{
    return Ok(_context.Feedbacks.ToList());
}
}