using ProfileBook.API.Helpers;

namespace Xunit.test;

public class UnitTest1
{
    [Fact]
    public void PasswordHelper_ShouldHashAndVerifyPassword()
    {
        const string password = "StrongPassword123";

        var hashedPassword = PasswordHelper.HashPassword(password);

        Assert.NotEqual(password, hashedPassword);
        Assert.True(PasswordHelper.VerifyPassword(password, hashedPassword));
        Assert.False(PasswordHelper.VerifyPassword("wrong-password", hashedPassword));
    }
}
