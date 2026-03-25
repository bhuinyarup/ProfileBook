# ProfileBook

ProfileBook is a moderated community sharing platform built with Angular and ASP.NET Core Web API. Users can register, log in, create posts, react to approved posts with likes and comments, and track their own submissions. Administrators can review pending posts before they appear in the public feed.

## Key Features

- JWT-based authentication and protected API access
- Role-aware navigation and admin moderation routes
- User registration and login with stronger validation
- Create, edit, resubmit, and delete personal posts before approval
- Admin approval and rejection workflow
- Public feed with likes, comments, and engagement counts
- Responsive Angular UI with improved client-side validation
- Submission report included as Markdown and PDF

## Tech Stack

- Frontend: Angular 21, TypeScript, HTML, CSS
- Backend: ASP.NET Core Web API, Entity Framework Core
- Database: SQL Server
- Testing: Angular unit tests with Vitest, xUnit for .NET

## Project Structure

- `/ProfileBook.API` - ASP.NET Core backend
- `/profilebook-ui` - Angular frontend
- `/Xunit.test` - backend unit tests
- `/SUBMISSION_REPORT.md` - submission report
- `/SUBMISSION_REPORT.pdf` - PDF version of the report

## Run In VS Code

1. Open the folder `/Users/rupayanbhuinya/Projects/ProfileBookNew` in VS Code.
2. Start the backend:

```bash
cd ProfileBook.API
dotnet run
```

3. Start the frontend in a second terminal:

```bash
cd profilebook-ui
npm install
npm start
```

4. Open [http://localhost:4200](http://localhost:4200).

## API and Security Notes

- The Angular frontend is configured to call the API at `http://localhost:5224/api`.
- JWT tokens are attached through an HTTP interceptor.
- Protected pages use route guards.
- Admin moderation routes are restricted to users with the `Admin` role.
- Client-side session checks automatically clear expired tokens and redirect to login.

## Validation Improvements

- Registration validates full name, username, email, password length, and password confirmation.
- Login validates email format and password length.
- Post creation and editing validate content length and optional image URLs.
- Comment creation is validated on both frontend and backend.

## Testing

Frontend:

```bash
cd profilebook-ui
npm test -- --watch=false
./node_modules/.bin/tsc -p tsconfig.app.json --noEmit
```

Backend:

```bash
dotnet build ProfileBook.API/ProfileBook.API.csproj
dotnet test Xunit.test/Xunit.test.csproj
```

## Default Workflow

1. Register as a user.
2. Log in and create a post.
3. View or edit your own pending/rejected posts in `My Posts`.
4. Log in as an admin account to review pending submissions.
5. Approved posts appear on the home feed, where users can like and comment.
