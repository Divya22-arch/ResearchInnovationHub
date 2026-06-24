using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.DTOs;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class DocumentController : ControllerBase
{
    private readonly AppDbContext _context;

    public DocumentController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("create")]
    public IActionResult CreateDocument(CreateDocumentDto dto)
    {
        var document = new Documents
        {
            ProjectId = dto.ProjectId,
            FileName = dto.FileName,
            FilePath = dto.FilePath
        };

        _context.Documents.Add(document);
        _context.SaveChanges();

        return Ok(document);
    }

    [HttpGet("project/{projectId}")]
    public IActionResult GetDocuments(int projectId)
    {
        var documents = _context.Documents
            .Where(d => d.ProjectId == projectId)
            .ToList();

        return Ok(documents);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteDocument(int id)
    {
        var document = _context.Documents
            .FirstOrDefault(d => d.DocumentId == id);

        if (document == null)
            return NotFound();

        _context.Documents.Remove(document);
        _context.SaveChanges();

        return Ok("Document Deleted Successfully");
    }
    [HttpGet("all")]
public IActionResult GetAllDocuments()
{
return Ok(_context.Documents.ToList());
}
[HttpPost("upload")]
public async Task<IActionResult> UploadDocument(IFormFile file)
{
    if (file == null || file.Length == 0)
        return BadRequest("No File Selected");

    var uploadsFolder = Path.Combine(
        Directory.GetCurrentDirectory(),
        "Uploads"
    );

    if (!Directory.Exists(uploadsFolder))
        Directory.CreateDirectory(uploadsFolder);

    var fileName = Guid.NewGuid() + "_" + file.FileName;

    var filePath = Path.Combine(
        uploadsFolder,
        fileName
    );

    using (var stream = new FileStream(filePath, FileMode.Create))
    {
        await file.CopyToAsync(stream);
    }

    return Ok(new
    {
        FileName = fileName,
        FilePath = filePath
    });
}
[HttpGet("download/{fileName}")]
public IActionResult DownloadDocument(string fileName)
{
    var folder = Path.Combine(
        Directory.GetCurrentDirectory(),
        "Uploads"
    );

    var filePath = Path.Combine(folder, fileName);

    if (!System.IO.File.Exists(filePath))
        return NotFound();

    var fileBytes = System.IO.File.ReadAllBytes(filePath);

    return File(
        fileBytes,
        "application/octet-stream",
        fileName
    );
}

}