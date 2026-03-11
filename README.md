# Project Management API

A multi-tenant REST API for project management built with **Node.js**, **Express**, and **MongoDB**. Features JWT-based authentication, tenant-scoped data isolation, owner-only authorization on mutations, input validation with field-level errors, and a layered architecture (Routes → Controllers → Services → Models).

## Tech Stack

| Layer          | Technology                          |
|----------------|-------------------------------------|
| Runtime        | Node.js                             |
| Framework      | Express 4                           |
| Database       | MongoDB + Mongoose                  |
| Auth           | JSON Web Tokens (`jsonwebtoken`)    |
| Password Hash  | bcryptjs (12 rounds)                |
| Validation     | express-validator                   |
| Config         | dotenv                              |
| Dev Server     | nodemon                             |

## Local Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd Backend

# 2. Create your environment file
cp .env.example .env
# Edit .env with your MongoDB connection string and a strong JWT secret

# 3. Install dependencies
npm install

# 4. Start the dev server (requires a running MongoDB instance)
npm run dev
```

The server starts at `http://localhost:5000` by default.

## Environment Variables

See [`.env.example`](.env.example):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/project_management
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
```

## API Endpoints

### Health

| Method | Path           | Auth | Description       |
|--------|----------------|------|-------------------|
| GET    | `/api/health`  | ✗    | Health check      |

### Authentication

| Method | Path                  | Auth | Description                          |
|--------|-----------------------|------|--------------------------------------|
| POST   | `/api/auth/register`  | ✗    | Register a new user                  |
| POST   | `/api/auth/login`     | ✗    | Login and receive a JWT              |

**Register body:**
```json
{ "name": "Alice", "email": "alice@example.com", "password": "secret123", "tenantId": "tenant-1" }
```

**Login body:**
```json
{ "email": "alice@example.com", "password": "secret123", "tenantId": "tenant-1" }
```

### Projects (all require `Authorization: Bearer <token>`)

| Method | Path                 | Auth | Description                                  |
|--------|----------------------|------|----------------------------------------------|
| POST   | `/api/projects`      | ✔    | Create a project                             |
| GET    | `/api/projects`      | ✔    | List all projects for the authenticated tenant |
| GET    | `/api/projects/:id`  | ✔    | Get a single project by ID                   |
| PUT    | `/api/projects/:id`  | ✔    | Update a project (owner only, else 403)      |
| DELETE | `/api/projects/:id`  | ✔    | Delete a project (owner only, else 403)      |

**Create / Update body:**
```json
{ "title": "Website Redesign", "description": "Revamp the landing page", "status": "todo" }
```

Status must be one of: `todo`, `in_progress`, `done`.

## Project Structure

```
├── server.js                   # Entry point
├── src/
│   ├── app.js                  # Express app setup
│   ├── config/
│   │   ├── db.js               # MongoDB connection
│   │   └── env.js              # Environment config
│   ├── controllers/
│   │   ├── authController.js
│   │   └── projectController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT verification
│   │   ├── errorHandler.js     # Global error handler
│   │   └── validate.js         # express-validator runner
│   ├── models/
│   │   ├── Project.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── project.routes.js
│   ├── services/
│   │   ├── authService.js
│   │   └── projectService.js
│   └── utils/
│       ├── asyncWrapper.js
│       └── response.js
├── .env.example
├── .gitignore
└── package.json
```

## Deployment

This API is ready to deploy on [**Render**](https://render.com) free tier:

1. Push the repository to GitHub.
2. Create a new **Web Service** on Render and connect the repo.
3. Set the **Build Command** to `npm install`.
4. Set the **Start Command** to `npm start`.
5. Add environment variables (`MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`) in the Render dashboard — use a **MongoDB Atlas** free cluster for the database.
6. Deploy. Render will assign a public URL automatically.

> **Tip:** On the free tier the service spins down after inactivity. The first request after idle will take a few seconds to cold-start.
