# Todo App

## Overview

A fullstack todo app build with React Native (Expo). The backend is built on Convex, a serverless platform providing a real-time database and server functions, written entirely in TypeScript.

## Features

- **Convex**: Serves as the real-time, serverless backend, handling database operations and business logic.
- **TypeScript**: Ensures type safety and code quality for all server-side functions.
- **Declarative Schema**: Data models and validation rules are strictly defined in `convex/schema.ts`.

## Getting Started

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/lexizuchenna/hng-frontend-3-b.git
    cd hng-frontend-3-b
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file from the `.env.example` and populate it with your Convex deployment details.

4.  **Run the Convex development server:**
    This command authenticates, syncs your schema, and provides the necessary environment variables for your `.env` file.
    ```bash
    npx convex dev
    ```
5.  **Start the expo go server**

    ```bash
    npm start
    ```

### Environment Variables

All required environment variables should be placed in a `.env` file in the root directory.

- `CONVEX_DEPLOYMENT`: The deployment name provided by the `npx convex dev` command.
  - Example: `CONVEX_DEPLOYMENT="dev:your-project-name-123"`
- `EXPO_PUBLIC_CONVEX_URL`: The URL to your Convex project backend.
  - Example: `EXPO_PUBLIC_CONVEX_URL="https://your-project-name.convex.cloud"`

## API Documentation

### Base URL

The API is not a traditional REST API. It consists of server functions (queries and mutations) that are called using the Convex client SDK, which is configured with the `EXPO_PUBLIC_CONVEX_URL`. The endpoints below represent these server functions.

### Endpoints

#### POST /todos

Creates a new todo item. This corresponds to the `createTodo` mutation.

**Request**:

```json
{
  "title": "Finish the documentation",
  "dueDate": "7/29/2024",
  "order": 1
}
```

**Response**:
A success response returns the unique identifier (`_id`) of the newly created todo document.

```json
{
  "_id": "j3xyz89abc123def456ghi"
}
```

**Errors**:

- `400 Bad Request`: The request payload is missing required fields or contains invalid data types.
- `500 Internal Server Error`: Failed to insert the document into the database.

#### GET /todos

Retrieves all todo items, sorted by their `order`. This corresponds to the `getTodos` query.

**Request**:
No payload required.

**Response**:
A success response returns an array of todo objects.

```json
[
  {
    "_id": "j3xyz89abc123def456ghi",
    "_creationTime": 1678886400000,
    "title": "Finish the documentation",
    "dueDate": "7/29/2024",
    "status": "active",
    "order": 1
  },
  {
    "_id": "k4abc123def456ghi789jkl",
    "_creationTime": 1678886500000,
    "title": "Deploy to production",
    "dueDate": "7/30/2024",
    "status": "completed",
    "order": 2
  }
]
```

**Errors**:

- `500 Internal Server Error`: An error occurred while querying the database.

#### PATCH /todos/:id

Updates an existing todo item's status or order. This corresponds to the `updateTodo` mutation.

**Request**:
The payload includes the document `id` and the fields to be updated. At least one optional field must be provided.

```json
{
  "id": "j3xyz89abc123def456ghi",
  "status": "completed",
  "order": 1
}
```

**Response**:
A successful update returns a `204 No Content` response or null.

**Errors**:

- `400 Bad Request`: The request payload contains invalid data types.
- `404 Not Found`: A todo with the specified `id` does not exist.
- `500 Internal Server Error`: The database patch operation failed.

#### DELETE /todos/:id

Deletes a specific todo item. This corresponds to the `deleteTodo` mutation.

**Request**:
The payload must contain the `id` of the todo document to be deleted.

```json
{
  "id": "j3xyz89abc123def456ghi"
}
```

**Response**:
A successful deletion returns a `204 No Content` response or null.

**Errors**:

- `404 Not Found`: A todo with the specified `id` does not exist.
- `500 Internal Server Error`: The database delete operation failed.

---
