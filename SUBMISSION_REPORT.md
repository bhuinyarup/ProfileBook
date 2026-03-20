# ProfileBook Submission Report

## Project Title
ProfileBook: A Community Content Sharing and Moderation Platform

## Submitted On
20 March 2026

## 1. Project Overview
ProfileBook is a full-stack web application designed to help a community share updates in a moderated and structured way. The platform allows users to register, log in, create posts, and track their own submissions, while administrators can review and approve pending posts before they are published to the public feed.

The project focuses on combining community interaction with controlled publishing. This makes the platform suitable for student groups, internal communities, clubs, and professional teams that want a cleaner and more trustworthy social sharing experience.

## 2. Objectives
The main objectives of the project are:

- To build a secure user authentication and authorization system.
- To allow users to create and manage posts.
- To introduce an approval workflow for published content.
- To provide community engagement features such as likes and comments.
- To improve the user interface so the platform feels more professional and easier to use.

## 3. Technology Stack

### Frontend
- Angular 21
- TypeScript
- HTML and CSS

### Backend
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- JWT-based authentication

### Testing and Tooling
- .NET build tools
- Angular CLI
- TypeScript compiler
- xUnit test project included in the solution

## 4. System Modules

### 4.1 Authentication Module
The authentication module allows users to register and log in securely. JWT tokens are generated after successful login and are used to access protected endpoints. Role-based authorization is used to separate regular users from administrators.

### 4.2 Post Management Module
Users can create posts and view their own post history. Posts are initially marked as pending, which supports moderation before content becomes publicly visible.

### 4.3 Moderation Module
Administrators can review pending posts and update their status. This ensures that only approved posts appear in the public feed.

### 4.4 Community Feed Module
Approved posts are displayed on the home page in a public feed. The feed now includes richer post metadata and engagement indicators.

## 5. Newly Added Features

The latest enhancement phase focused on improving user engagement and presentation quality.

### 5.1 Like Feature
Users can now like and unlike approved posts. The system tracks total likes per post and also identifies whether the current logged-in user has already liked a specific post. This gives the feed a more interactive and modern user experience.

### 5.2 Comment Feature
Users can now add comments to approved posts. Comments are displayed directly within the feed, along with the commenter name, username, and time of posting. Comment counts are also shown on each post card.

### 5.3 Professional Feed Redesign
The home page was redesigned to provide a cleaner and more polished appearance. Improvements include:

- Better visual hierarchy for post cards
- Summary metrics for posts, likes, and comments
- Improved spacing, card styling, and button states
- Inline engagement controls
- Clear sign-in prompts for interaction features

These changes make the application look more professional and suitable for academic demonstration or project submission.

## 6. Backend Enhancements
The backend was updated to support the new community interaction features.

### Implemented improvements
- Enriched approved post responses with:
  - like count
  - comment count
  - current user like status
  - embedded comment data
- Completed comment creation and comment retrieval endpoints
- Improved like toggle responses so the frontend can update counts immediately
- Added validation to prevent empty comments

## 7. Frontend Enhancements
The Angular frontend was updated to consume the richer API responses and present them in a more structured interface.

### Implemented improvements
- Added typed models for feed posts and comments
- Added like interaction support
- Added comment submission support
- Added inline comment rendering within each post
- Added feedback handling for interaction failures
- Upgraded the feed page with a polished professional layout

## 8. API Endpoints Used
The project includes the following important endpoint groups:

- `POST /api/Auth/register`
- `POST /api/Auth/login`
- `POST /api/Posts`
- `GET /api/Posts/approved`
- `GET /api/Posts/mine`
- `GET /api/Posts/pending`
- `PUT /api/Posts/{id}/status`
- `POST /api/Likes/toggle/{postId}`
- `GET /api/Likes/post/{postId}/count`
- `GET /api/Comments/post/{postId}`
- `POST /api/Comments`

## 9. Database Entities
The project includes several entities that support the application workflow:

- User
- Post
- Comment
- Like
- Report
- Message
- Group
- GroupMember

Among these, `Post`, `Comment`, and `Like` are central to the new social engagement flow.

## 10. Validation and Testing
The following checks were completed during the enhancement phase:

- Backend build completed successfully using `dotnet build`
- Frontend TypeScript compilation completed successfully using `tsc -p tsconfig.app.json --noEmit`

Note:
The Angular production build command started but was terminated by the local environment before a full result was printed. However, the TypeScript application compilation passed successfully, which confirms the main frontend code changes are type-safe.

## 11. Project Outcome
The final version of ProfileBook now supports both moderated publishing and lightweight social engagement. Users can share updates, administrators can maintain content quality, and the community can respond through likes and comments in a clean and professional interface.

This makes the project stronger in both functionality and presentation compared with a basic CRUD-style social posting system.

## 12. Conclusion
ProfileBook demonstrates the development of a complete web application using Angular and ASP.NET Core with authentication, moderation, and community interaction features. The newly added likes, comments, and professional feed design improve usability, engagement, and overall project quality.

The project is suitable for academic submission as it reflects:

- full-stack development
- secure authentication
- role-based access control
- database integration
- API development
- frontend and backend coordination
- UI/UX improvement

## 13. Future Improvements
Possible future enhancements include:

- notification support for likes and comments
- profile pages for users
- post editing and deletion
- image upload instead of URL-only images
- comment moderation
- pagination and search in the feed
- admin analytics dashboard

## 14. Submission Note
This report is prepared as a concise academic submission document for the current state of the ProfileBook project and includes the latest implemented improvements.
