using Microsoft.Extensions.Configuration;
using ProfileBook.API.Helpers;
using ProfileBook.API.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace Xunit.test
{
    public class PostControllerTests
    {
        [Fact]
        public void JwtHelper_ShouldGenerateTokenWithExpectedClaims()
        {
            var configuration = new ConfigurationBuilder()
                .AddInMemoryCollection(new Dictionary<string, string?>
                {
                    ["Jwt:Key"] = "ThisIsAVeryStrongSecretKeyForJwtToken12345",
                    ["Jwt:Issuer"] = "ProfileBookAPI",
                    ["Jwt:Audience"] = "ProfileBookUsers"
                })
                .Build();

            var helper = new JwtHelper(configuration);
            var user = new User
            {
                UserId = 9,
                Username = "rupayan",
                Email = "rupayan@example.com",
                Role = "Admin"
            };

            var token = helper.GenerateToken(user);
            var parsedToken = new JwtSecurityTokenHandler().ReadJwtToken(token);

            Assert.Equal("ProfileBookAPI", parsedToken.Issuer);
            Assert.Contains(parsedToken.Claims, claim => claim.Type == ClaimTypes.NameIdentifier && claim.Value == "9");
            Assert.Contains(parsedToken.Claims, claim => claim.Type == ClaimTypes.Role && claim.Value == "Admin");
        }
    }
}
