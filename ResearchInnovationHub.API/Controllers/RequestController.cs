using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.DTOs;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class RequestController : ControllerBase
{
    private readonly AppDbContext _context;

    public RequestController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("send")]
    public IActionResult SendRequest(SendRequestDto dto)
    {
        var request = new Request
        {
            ProjectId = dto.ProjectId,
            UserId = dto.UserId,
            Status = "Pending"
        };

        _context.JoinRequests.Add(request);
        _context.SaveChanges();

        return Ok("Join Request Sent Successfully");
    }

    [HttpGet("all")]
    public IActionResult GetAllRequests()
    {
        return Ok(_context.JoinRequests.ToList());
    }
    [HttpPut("accept/{id}")]
public IActionResult AcceptRequest(int id)
{
    var request = _context.JoinRequests
        .FirstOrDefault(r => r.RequestId == id);

    if (request == null)
        return NotFound("Request Not Found");

    request.Status = "Accepted";

    var member = new Members
    {
        ProjectId = request.ProjectId,
        UserId = request.UserId
    };

    _context.ProjectMembers.Add(member);

    _context.SaveChanges();

    return Ok("Request Accepted and Member Added");
}
[HttpPut("reject/{id}")]
public IActionResult RejectRequest(int id)
{
    var request = _context.JoinRequests
        .FirstOrDefault(r => r.RequestId == id);

    if (request == null)
        return NotFound("Request Not Found");

    request.Status = "Rejected";

    _context.SaveChanges();

    return Ok("Request Rejected");
}
}