using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class MembersController : ControllerBase
{
private readonly AppDbContext _context;


public MembersController(AppDbContext context)
{
    _context = context;
}

[HttpPost]
public IActionResult AddMember(Members member)
{
    _context.ProjectMembers.Add(member);

    _context.SaveChanges();

    return Ok(member);
}

[HttpGet]
public IActionResult GetAllMembers()
{
    return Ok(_context.ProjectMembers.ToList());
}

[HttpDelete("{id}")]
public IActionResult DeleteMember(int id)
{
    var member = _context.ProjectMembers
        .FirstOrDefault(m => m.Id == id);

    if (member == null)
        return NotFound("Member Not Found");

    _context.ProjectMembers.Remove(member);

    _context.SaveChanges();

    return Ok("Member Removed Successfully");
}


}
