# TODO API Documentation

## Overview
A RESTful API built with Express.js and Mongoose for managing TODO items.

**Base URL:** `http://localhost:3001` (or configured via environment)

---

## Endpoints

### 1. Get All Todos
```http
GET /todos
```
| Parameter | Type | Description |
|-----------|------|-------------|
| None | - | Returns all todos in the database |

**Response:** `200 OK`
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Learn Vue",
    "description": "Understand Vue fundamentals",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### 2. Create New Todo
```http
POST /todos
```
| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| title | string | Title of the todo | Yes |
| description | string | Optional description | No |

**Request Example:**
```json
{
  "title": "Learn Express.js",
  "description": "Build a RESTful API"
}
```

**Response:** `201 Created`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Learn Express.js",
  "description": "Build a RESTful API",
  "completed": false,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Errors:**
| Status Code | Error Message |
|-------------|---------------|
| `400` | Title is required and must be a non-empty string |

---

### 3. Get Single Todo by ID
```http
GET /todos/:id
```
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId (or hex string) |

**Response:** `200 OK`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Learn Vue",
  "description": "Understand Vue fundamentals",
  "completed": false,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Errors:**
| Status Code | Error Message |
|-------------|---------------|
| `404` | Todo not found |

---

### 4. Update Todo (Toggle Completion)
```http
PUT /todos/:id
```
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId |
| completed | boolean | New completion status |

**Request Example:**
```json
{
  "completed": true
}
```

**Response:** `200 OK`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Learn Vue",
  "description": "Understand Vue fundamentals",
  "completed": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:35:00.000Z"
}
```

**Errors:**
| Status Code | Error Message |
|-------------|---------------|
| `400` | Completed must be a boolean value |
| `404` | Todo not found |

---

### 5. Delete Todo
```http
DELETE /todos/:id
```
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId |

**Response:** `200 OK`
```json
{
  "message": "Todo deleted successfully",
  "deletedTodo": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Learn Vue",
    "description": "Understand Vue fundamentals",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Errors:**
| Status Code | Error Message |
|-------------|---------------|
| `404` | Todo not found |

---

## Error Handling

### Standard HTTP Status Codes
| Code | Meaning | Example |
|------|---------|---------|
| `200` | OK | Successful GET, PUT, DELETE requests |
| `201` | Created | Successful POST (resource created) |
| `400` | Bad Request | Validation errors, malformed data |
| `404` | Not Found | Resource doesn't exist |
| `500` | Internal Server Error | Server-side errors, database issues |

### Error Response Format
```json
{
  "error": "Error message describing what went wrong"
}
```

---

## Testing with Thunder Client / Postman

1. Install Thunder Client VS Code extension or use Postman
2. Import `.tclient.json` file to the project folder
3. Select the appropriate collection from Thunder Client sidebar
4. Run requests to test endpoints

---

## Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/tododb
PORT=3001
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001
```

---

## License
MIT
