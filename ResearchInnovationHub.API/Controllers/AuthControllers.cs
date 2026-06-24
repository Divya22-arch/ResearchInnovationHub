using Microsoft.AspNetCore.Mvc;
using ResearchInnovationHub.API.Data;
using ResearchInnovationHub.API.DTOs;
using ResearchInnovationHub.API.Models;
using ResearchInnovationHub.API.Helpers;
using Microsoft.AspNetCore.Authorization;

namespace ResearchInnovationHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IConfiguration _configuration;

    public AuthController(
        AppDbContext context,
        IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    [HttpPost("register")]
    public IActionResult Register(RegisterDto registerDto)
    {
        var user = new User
        {
            Name = registerDto.Name,
            Email = registerDto.Email,
            Password = registerDto.Password,
            Role = registerDto.Role
        };

        _context.Users.Add(user);
        _context.SaveChanges();

        return Ok("User Registered Successfully");
    }

   [HttpPost("login")]
public IActionResult Login(LoginDto loginDto)
{
    var user = _context.Users.FirstOrDefault(
        u => u.Email == loginDto.Email &&
             u.Password == loginDto.Password);

    if (user == null)
    {
        return Unauthorized("Invalid Email or Password");
    }

    var token = JwtHelper.GenerateToken(
        user,
        _configuration);

    return Ok(new
    {
        token = token,
        id = user.Id,
        name = user.Name,
        email = user.Email,
        role = user.Role
    });
}
        
    
  [HttpPost("forgot-password")]
public IActionResult ForgotPassword(ForgotPasswordDto dto)
{
    var allUsers = _context.Users.ToList();

    return Ok(new
    {
        EnteredEmail = dto.Email,
        TotalUsers = allUsers.Count,
        Emails = allUsers.Select(x => x.Email)
    });
}
[HttpPost("verify-otp")]
public IActionResult VerifyOtp(VerifyOtpDto dto)
{
    var record = _context.PasswordResetOtps
        .OrderByDescending(x => x.Id)
        .FirstOrDefault(x =>
            x.Email == dto.Email &&
            x.OtpCode == dto.Otp);

    if (record == null)
        return BadRequest("Invalid OTP");

    if (record.ExpiryTime < DateTime.Now)
        return BadRequest("OTP Expired");

    return Ok("OTP Verified");
}
[HttpPost("reset-password")]
public IActionResult ResetPassword(
    ResetPasswordDto dto)
{
    var user = _context.Users
        .FirstOrDefault(x =>
            x.Email == dto.Email);

    if (user == null)
        return NotFound();

    user.Password = dto.NewPassword;

    _context.SaveChanges();

    return Ok("Password Updated");
}
[HttpGet("profile/{id}")]
public IActionResult GetProfile(int id)
{
    var user = _context.Users
        .FirstOrDefault(x => x.Id == id);

    if (user == null)
        return NotFound();

    return Ok(new
    {
        user.Id,
        user.Name,
        user.Email,
        user.Role
    });
}

[HttpGet("profile-summary/{id}")]
public IActionResult ProfileSummary(int id)
{
    var user = _context.Users
        .FirstOrDefault(x => x.Id == id);

    if (user == null)
        return NotFound();

    var projectCount =
        _context.Projects.Count();

    var documentCount =
        _context.Documents.Count();

    var feedbackCount =
        _context.Feedbacks.Count();

    return Ok(new
    {
        user.Name,
        user.Email,
        user.Role,
        Projects = projectCount,
        Documents = documentCount,
        Feedbacks = feedbackCount
    });
}
[HttpPut("update-profile/{id}")]
public IActionResult UpdateProfile(
    int id,
    UpdateProfileDto dto)
{
    var user = _context.Users
        .FirstOrDefault(x => x.Id == id);

    if (user == null)
        return NotFound();

    user.Name = dto.Name;
    user.Email = dto.Email;
    user.Password = dto.Password;

    _context.SaveChanges();

    return Ok("Profile Updated");
}
}