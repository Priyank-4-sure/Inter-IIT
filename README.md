# React Article & Comment System Frontend

## Overview

This is a React-based frontend application for an article and nested comment system. It supports:
- Displaying articles with titles, descriptions, upvotes
- Nested comments with multiple reply layers
- Upvote/downvote functionality for articles and comments
- User integration showing avatars and names
- Local state management for voting and commenting

## Project Structure

- `src/components/Article.jsx` - Displays an article and upvote controls
- `src/components/Comment.jsx` - Recursive comment rendering with reply and vote toggling
- `src/pages/PostPage.jsx` - Main page integrating articles and comments, handling routing
- `data/` - JSON files holding articles, users, and comments data
- `Dockerfile` - For containerizing the React app and serving via nginx
- `.gitignore` - Configuration for excluding unnecessary files like node_modules

## Dockerization

The project uses Docker multi-stage builds:
1. Build Stage: Uses Node.js to install dependencies and build the React production bundle.
2. Serve Stage: Uses nginx to serve static files efficiently in production.

### Build and Run via Docker


Open your browser at `http://localhost:8080` to see the app running inside a container.

## GitHub Setup

The repository includes necessary files for building and running the project, with `node_modules` ignored to keep the repo lightweight. Dependencies are managed via `package.json`.

## How to Use

- Clone the repository
- Run `npm install` to install dependencies
- Run `npm start` for development or use Docker for production
  
## Future Work

- Backend integration with RESTful API for real-time article and comment management.
- Authentication and user session management.
- Enhanced UI/UX and deployment automation.

---

This project demonstrates modular React architecture, recursive data handling for nested comments, and containerization best practices.

For any questions or contributions, feel free to contact me.

---

**Author:** Priyank Agarwal
**GitHub:** [https://github.com/Priyank-4-sure/Inter-IIT](https://github.com/Priyank-4-sure/Inter-IIT)
