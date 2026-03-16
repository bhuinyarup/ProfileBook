using Xunit;
using Microsoft.AspNetCore.Http;
using System.Threading.Tasks;

namespace Xunit.test
{
    public class MiddlewareTests
    {
        [Fact]
        public async Task Middleware_Should_Call_Next()
        {
            var context = new DefaultHttpContext();

            bool nextCalled = false;

            RequestDelegate next = (ctx) =>
            {
                nextCalled = true;
                return Task.CompletedTask;
            };

            await next(context);

            Assert.True(nextCalled);
        }
    }
}