using Microsoft.EntityFrameworkCore;
using ResearchInnovationHub.API.Models;

namespace ResearchInnovationHub.API.Data;


public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }

    public DbSet<Project> Projects { get; set; }

    public DbSet<Feedback> Feedbacks { get; set; }

    public DbSet<Update> ProgressUpdates { get; set; }

    public DbSet<Documents> Documents { get; set; }

    public DbSet<Request> JoinRequests { get; set; }

    public DbSet<Members> ProjectMembers { get; set; }
    public DbSet<ChatMessage> ChatMessages { get; set; }
    public DbSet<PasswordResetOtp> PasswordResetOtps { get; set; }
}