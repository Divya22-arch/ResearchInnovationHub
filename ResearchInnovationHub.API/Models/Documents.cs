using System.ComponentModel.DataAnnotations;

namespace ResearchInnovationHub.API.Models;

public class Documents
{
    [Key]
    public int DocumentId { get; set; }

    public int ProjectId { get; set; }

    public string FileName { get; set; } = "";

    public string FilePath { get; set; } = "";
}