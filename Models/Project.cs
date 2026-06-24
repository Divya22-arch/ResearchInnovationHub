using System;
namespace ResearchInnovationHub.API.Models;
public class Project
{
    public int ProjectId { get; set;} 
    public string Title {get ; set;} = "";
    public string Description {get; set;}
    public string Domain {get; set;}
    public string Status {get; set;}
    public int CreatedBy {get ; set;}
    public DateTime CreatedDate{get ; set;}
    
    public Project
    (
        int projectId,string title,string description,string domain,string status,int createdBy , DateTime createdDate)
    {
        ProjectId = projectId;
        Title = title;
        Description = description;
        Domain = domain;
        Status = status;
        CreatedBy = createdBy;
        CreatedDate = createdDate;
    }
}