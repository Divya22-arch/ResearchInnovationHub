using System;
namespace ResearchInnovationHub.API.Models;
public class Request
{
    public int RequestId {get ; set;}
    public int ProjectId {get ; set;}
    public int UserId {get ; set;}  
    public string status {get; set;} 
    public Request(int requestId , int projectId , int userId,string status)
    {
        RequestId = requestId;
        ProjectId = projectId;
        UserId = userId;
        Status = status;
    }
}