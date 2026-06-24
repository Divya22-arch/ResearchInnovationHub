using System;
namespace ResearchInnovationHub.API.Models;
public class User
{
    public int Id {get; set;} = 0;
    public string Name { get; set;} = "";
    public string Email{ get; set;} = "";
    public string Password { get; set;} = "";
    public string Role { get; set;} = "";
    public User( 
        int id , string name, string email, string password
, string role)
    {
        Id = id ;
        Name = name;
        Email = email;
        Password = password;
        Role = role;

    }
    

}