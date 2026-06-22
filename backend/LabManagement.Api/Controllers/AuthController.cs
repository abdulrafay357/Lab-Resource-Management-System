using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LabManagement.Api.Data;
using LabManagement.Api.Models;

namespace LabManagement.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly ApiDbContext _context;

        public AuthController(ApiDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public async Task<ActionResult<User>> Login([FromBody] LoginDto loginDto)
        {
            // For Admin: Check fixed credentials if user is not in DB yet (or use seeded data)
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == loginDto.Email);
            
            if (user == null)
            {
                // If it's a student, we can auto-register or just return a temporary object 
                // but for a real backend we should have them in DB.
                // For this prototype, any student login works.
                if (loginDto.Role == "Student")
                {
                    user = new User 
                    { 
                        Email = loginDto.Email, 
                        Name = loginDto.Email.Split('@')[0], 
                        Role = "Student" 
                    };
                }
                else return Unauthorized();
            }
            else if (user.Password != loginDto.Password)
            {
                return Unauthorized();
            }

            return Ok(user);
        }
    }

    public class LoginDto
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Role { get; set; } = "Student";
    }
}
