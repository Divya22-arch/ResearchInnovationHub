namespace ResearchInnovationHub.API.Models;

public class PasswordResetOtp
{
    public int Id { get; set; }

    public string Email { get; set; } = "";

    public string OtpCode { get; set; } = "";

    public DateTime ExpiryTime { get; set; }
}