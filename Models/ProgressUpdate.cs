using System;
namespace ReseaechInnovationHub.API.Models;
public class Update
{
    public int UpdateId{get; set;} 
    public int ProjectId{get; set;} 
    public string Description{get; set;}
    public int ProgressPercentage{get; set;}
    public DateTime Date{get;set;}
    public Update(int updateId, int projectId, string description, int progressPercentage , DateTime date)
    {
        UpdateId = updateId;
        ProjectId = projectId;
        Description = description;
        ProgressPercentage = progressPercentage;
        Date = date;
    }
}