namespace ResearchInnovationHub.API.DTOs;

public class SendMessageDto
{
    public int ProjectId { get; set; }

    public int UserId { get; set; }

    public string Message { get; set; } = "";
}