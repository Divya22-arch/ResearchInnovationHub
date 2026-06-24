using Microsoft.AspNetCore.SignalR;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Hubs;

public class ChatHub : Hub
{
    private readonly AppDbContext _context;

    public ChatHub(AppDbContext context)
    {
        _context = context;
    }

    public async Task JoinProject(int projectId)
    {
        await Groups.AddToGroupAsync(
            Context.ConnectionId,
            $"Project-{projectId}"
        );
    }

    public async Task SendMessage(
        int projectId,
        int userId,
        string message)
    {
        var chatMessage = new ChatMessage
        {
            ProjectId = projectId,
            UserId = userId,
            Message = message,
            SentAt = DateTime.Now
        };

        _context.ChatMessages.Add(chatMessage);

        await _context.SaveChangesAsync();

        await Clients.Group($"Project-{projectId}")
            .SendAsync(
                "ReceiveMessage",
                userId,
                message,
                chatMessage.SentAt
            );
    }
}