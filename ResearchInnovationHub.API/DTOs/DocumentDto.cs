namespace ResearchInnovationHub.API.DTOs;

public class CreateDocumentDto
{
    public int ProjectId { get; set; }

    public string FileName { get; set; } = "";

    public string FilePath { get; set; } = "";
}