# TODO App - Complete Project

A full-stack TODO application built with Vue 3, Vite, Express.js, and MongoDB.

## Features

- ✅ Create new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Filter todos (All/Active/Completed)
- ✅ Responsive design with dark mode support
- ✅ Clean and modern UI

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | Vue 3 + Vite |
| Backend | Express.js |
| Database | MongoDB (with Mongoose) |
| Styling | Vanilla CSS (no framework) |

---

## Table of Contents

- [Quick Start](#quick-start)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running Locally](#running-locally)
- [Docker Deployment](#docker-deployment)
- [API Documentation](#api-documentation)
- [Development Tips](#development-tips)
- [Troubleshooting](#troubleshooting)

---

## Quick Start

```bash
# Clone or navigate to the project
cd todo-test

# Using Docker (recommended for beginners)
docker-compose up --build

# Access the app:
# - Frontend: http://localhost:5173
# - Backend API: http://localhost:3001
# - MongoDB: localhost:27017
```

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** for version control

### Optional: Docker

- **Docker Desktop** - [Download](https://www.docker.com/products/docker-desktop/)
- For development optimizations, see the [Docker Deployment](#docker-deployment) section

---

## Project Structure

```
todo-test/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── models/         # Mongoose models
│   │   │   └── Todo.ts
│   │   └── index.ts        # Main Express application
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # Vue 3 + Vite application
│   ├── src/
│   │   ├── components/     # Vue components
│   │   │   ├── AddTodo.vue
│   │   │   ├── TodoItem.vue
│   │   │   └── TodoList.vue
│   │   ├── App.vue        # Main application component
│   │   ├── api.js         # API client
│   │   ├── main.js        # Entry point
│   │   └── style.css      # Global styles
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml      # Docker configuration
├── .dockerignore           # Docker ignore file
├── Session_4_Testing_Polish.md    # Testing & Polish notes
└── Session_X_Deployment_Preparation.md  # Deployment notes (to be created)
```

---

## Installation

### Using npm

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ../frontend
npm install

# Return to root
cd ..
```

### Using Yarn

```bash
# Install backend dependencies
cd backend
yarn install

# Install frontend dependencies  
cd ../frontend
yarn install

# Return to root
cd ..
```

---

## Running Locally

### Backend

```bash
# Navigate to backend directory
cd backend

# Start MongoDB (if not using Docker)
mongod --dbpath ./data/db  # or use a separate MongoDB container

# Create .env file in backend/
echo "MONGODB_URI=mongodb://localhost:27017/tododb" > .env
echo "PORT=3001" >> .env

# Start the server
npm run dev
```

Backend will start on `http://localhost:3001`

### Frontend

```bash
# Navigate to frontend directory
cd ../frontend

# Create .env file in frontend/
echo "VITE_API_URL=http://localhost:3001" > .env

# Start the development server
npm run dev
```

Frontend will start on `http://localhost:5173`

### Both Together

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd ../frontend
npm run dev
```

---

## Docker Deployment

The project includes a `docker-compose.yml` for easy deployment.

### Run with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Or in detached mode (background)
docker-compose up -d --build
```

### Stop Services

```bash
# Stop all containers
docker-compose down

# Remove volumes (WARNING: deletes data)
docker-compose down -v
```

### View Logs

```bash
# View backend logs
docker-compose logs -f backend

# View frontend logs
docker-compose logs -f frontend

# View MongoDB logs
docker-compose logs -f mongodb
```

### Access Services

| Service | Port | URL |
|---------|------|-----|
| Frontend | 5173 | http://localhost:5173 |
| Backend API | 3001 | http://localhost:3001 |
| MongoDB | 27017 | mongodb://localhost:27017/tododb |

---

## API Documentation

The backend RESTful API supports the following endpoints:

### Base URL
```
http://localhost:3001
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| POST | `/todos` | Create new todo |
| GET | `/todos/:id` | Get single todo by ID |
| PUT | `/todos/:id` | Update todo (toggle completion) |
| DELETE | `/todos/:id` | Delete todo |

For detailed API documentation, see [backend/API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md)

### Testing with Thunder Client / Postman

1. Import the `.tclient.json` file in your Thunder Client or Postman collection
2. Run pre-configured requests for all CRUD operations
3. See request/response examples and error scenarios

---

## Development Tips

### Hot Reload

- **Frontend**: Vite automatically reloads on save (HMR enabled)
- **Backend**: Use `npm run dev` with nodemon for auto-restart

### Environment Variables

Create `.env` files in both `backend/` and `frontend/` directories.

**Backend (.env):**
```env
MONGODB_URI=mongodb://localhost:27017/tododb
PORT=3001
NODE_ENV=development
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:3001
```

### TypeScript

Backend uses TypeScript. Run `tsc` in the backend directory to check for type errors.

### MongoDB Data

To reset all data (WARNING: deletes all todos):
```bash
# Drop the database
mongo
> use tododb
> db.dropDatabase()
> exit
```

---

## Troubleshooting

### Backend Won't Start

**Issue**: MongoDB connection failed

**Solution**: Ensure MongoDB is running and accessible
```bash
# Check if MongoDB is running
docker ps | grep mongo

# Or check local MongoDB process
mongod --version
```

### Frontend Can't Connect to API

**Issue**: CORS error or wrong API URL

**Solution**: Update `VITE_API_URL` in frontend/.env
```env
# For Docker deployment:
VITE_API_URL=http://backend:3001

# For local development:
VITE_API_URL=http://localhost:3001
```

### Port Already in Use

**Issue**: Ports 5173 or 3001 already in use

**Solution**: Change the port in `docker-compose.yml` or kill the process using that port.

### Build Errors with Docker

**Issue**: "npm install" fails in container

**Solution**: Update `.dockerignore` files and ensure dependencies are installed locally first.

---

## Testing & Polish (Session 4)

This project has been tested and polished:

- ✅ All CRUD operations via Thunder Client/Postman
- ✅ Frontend-backend integration working
- ✅ Error handling in UI implemented
- ✅ Docker setup optimized for development
- ✅ Comprehensive README documentation
- ✅ API endpoints fully documented

See [Session_4_Testing_Polish.md](./Session_4_Testing_Polish.md) for detailed notes.

---

## License

MIT
