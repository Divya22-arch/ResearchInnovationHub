using System;
namespace ResearchInnovationHub.API.Models;
public class Members
{
    public int Id{get; set;}
    public int ProjectId{get; set;} 
    public int UserId{get; set;} 
    public Members(int id,int projectId, int userId)
    {
        Id = id;
        ProjectId = projectId;
        UserId = userId;
    }
}