using System.ComponentModel.DataAnnotations;

namespace ResearchInnovationHub.API.Models;

public class ChatMessage
{
    [Key]
    public int MessageId { get; set; }

    public int ProjectId { get; set; }

    public int UserId { get; set; }

    public string Message { get; set; } = string.Empty;

    public DateTime SentAt { get; set; }
}