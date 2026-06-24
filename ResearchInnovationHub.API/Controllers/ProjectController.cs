using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.DTOs;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ProjectController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProjectController(AppDbContext context)
    {
        _context = context;
    }

    // CREATE PROJECT
    [HttpPost]
    public IActionResult CreateProject([FromBody] CreateProjectDto dto)
    {
        var project = new Project
        {
            Title = dto.Title,
            Description = dto.Description,
            Domain = dto.Domain,
            Status = "Open",
            CreatedBy = 1,
            CreatedDate = DateTime.Now
        };

        _context.Projects.Add(project);
        _context.SaveChanges();

        return Ok(project);
    }

    // GET ALL PROJECTS
    [HttpGet]
    public IActionResult GetAllProjects()
    {
        var projects = _context.Projects.ToList();
        return Ok(projects);
    }

    // GET PROJECT BY ID
    [HttpGet("{id}")]
    public IActionResult GetProjectById(int id)
    {
        var project = _context.Projects
            .FirstOrDefault(p => p.ProjectId == id);

        if (project == null)
            return NotFound("Project Not Found");

        return Ok(project);
    }

    // UPDATE PROJECT
    [HttpPut("{id}")]
    public IActionResult UpdateProject(int id, [FromBody] UpdateProjectDto dto)
    {
        var project = _context.Projects
            .FirstOrDefault(p => p.ProjectId == id);

        if (project == null)
            return NotFound("Project Not Found");

        project.Title = dto.Title;
        project.Description = dto.Description;
        project.Domain = dto.Domain;
        project.Status = dto.Status;

        _context.SaveChanges();

        return Ok(project);
    }

    // DELETE PROJECT
    [HttpDelete("{id}")]
    public IActionResult DeleteProject(int id)
    {
        var project = _context.Projects
            .FirstOrDefault(p => p.ProjectId == id);

        if (project == null)
            return NotFound("Project Not Found");

        _context.Projects.Remove(project);
        _context.SaveChanges();

        return Ok("Project Deleted Successfully");
    }

    // SEARCH PROJECTS
    [HttpGet("search")]
    public IActionResult SearchProjects(string keyword)
    {
        var projects = _context.Projects
            .Where(p =>
                p.Title.Contains(keyword) ||
                p.Description.Contains(keyword) ||
                p.Domain.Contains(keyword))
            .ToList();

        return Ok(projects);
    }
    [HttpPut("approve/{id}")]
public IActionResult ApproveProject(int id)
{
    var project = _context.Projects
        .FirstOrDefault(x => x.ProjectId == id);

    if (project == null)
        return NotFound();

    project.Status = "Approved";

    _context.SaveChanges();

    return Ok("Project Approved");
}
[HttpPut("reject/{id}")]
public IActionResult RejectProject(int id)
{
    var project = _context.Projects
        .FirstOrDefault(x => x.ProjectId == id);

    if (project == null)
        return NotFound();

    project.Status = "Rejected";

    _context.SaveChanges();

    return Ok("Project Rejected");
}

}