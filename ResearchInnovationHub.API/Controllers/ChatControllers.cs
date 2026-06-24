using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.Models;
using ResearchInnovationHub.API.DTOs;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ChatController : ControllerBase
{
    private readonly AppDbContext _context;

    public ChatController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("project/{projectId}")]
    public IActionResult GetChatMessages(int projectId)
    {
        var messages = _context.ChatMessages
            .Where(m => m.ProjectId == projectId)
            .OrderBy(m => m.SentAt)
            .ToList();

        return Ok(messages);
    }
    [HttpPost("send")]
public IActionResult SendMessage(SendMessageDto dto)
{
    var chatMessage = new ChatMessage
    {
        ProjectId = dto.ProjectId,
        UserId = dto.UserId,
        Message = dto.Message,
        SentAt = DateTime.Now
    };

    _context.ChatMessages.Add(chatMessage);

    _context.SaveChanges();

    return Ok(chatMessage);
}
}