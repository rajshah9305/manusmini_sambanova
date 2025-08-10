# API Reference

## Authentication

All API endpoints require authentication using JWT tokens, except for the authentication endpoints themselves.

### Headers

```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

## Authentication Endpoints

### POST /api/auth/register

Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "user": {
    "id": "cuid123",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER"
  },
  "token": "jwt_token_here",
  "refreshToken": "refresh_token_here"
}
```

### POST /api/auth/login

Login with existing credentials.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "user": {
    "id": "cuid123",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER"
  },
  "token": "jwt_token_here",
  "refreshToken": "refresh_token_here"
}
```

### GET /api/auth/me

Get current user information.

**Response:**
```json
{
  "user": {
    "id": "cuid123",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Chat & AI Endpoints

### POST /api/chat/enhanced

Send a message to the AI agent for processing.

**Request Body:**
```json
{
  "message": "Create a business plan for a coffee shop",
  "sessionId": "session_id",
  "apiKeys": {
    "sambaNovaApiKey": "your_sambanova_key",
    "serperApiKey": "your_serper_key"
  },
  "attachedFiles": ["file_id_1", "file_id_2"],
  "context": {
    "previousMessages": [],
    "userPreferences": {}
  }
}
```

**Response:**
```json
{
  "message": {
    "id": "message_id",
    "content": "I'll help you create a comprehensive business plan...",
    "role": "assistant",
    "enhanced": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "taskId": "task_id",
  "enhanced": true
}
```

### GET /api/chat/sessions/:id/messages

Get messages for a specific session.

**Query Parameters:**
- `limit` (optional): Number of messages to return (default: 50)
- `offset` (optional): Number of messages to skip (default: 0)
- `before` (optional): ISO timestamp to get messages before this time

**Response:**
```json
{
  "messages": [
    {
      "id": "message_id",
      "content": "Hello, AI!",
      "role": "user",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 10
}
```

## Session Management

### GET /api/sessions

List all sessions for the authenticated user.

**Query Parameters:**
- `limit` (optional): Number of sessions to return (default: 20)
- `offset` (optional): Number of sessions to skip (default: 0)
- `search` (optional): Search term to filter sessions

**Response:**
```json
{
  "sessions": [
    {
      "id": "session_id",
      "name": "Business Plan Discussion",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 5
}
```

### POST /api/sessions

Create a new chat session.

**Request Body:**
```json
{
  "name": "New Business Ideas",
  "features": ["file_processing", "web_search"]
}
```

**Response:**
```json
{
  "session": {
    "id": "session_id",
    "name": "New Business Ideas",
    "features": ["file_processing", "web_search"],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## File Management

### POST /api/files/upload

Upload a file for processing.

**Request:** Multipart form data with file

**Response:**
```json
{
  "file": {
    "id": "file_id",
    "originalName": "document.pdf",
    "fileName": "processed_document.pdf",
    "fileType": "pdf",
    "size": 1024000,
    "summary": "AI-generated summary of the document"
  },
  "processingTaskId": "task_id"
}
```

### GET /api/files

List all files for the authenticated user.

**Query Parameters:**
- `limit` (optional): Number of files to return (default: 20)
- `offset` (optional): Number of files to skip (default: 0)
- `type` (optional): Filter by file type
- `search` (optional): Search term to filter files
- `tags` (optional): Array of tags to filter by

**Response:**
```json
{
  "files": [
    {
      "id": "file_id",
      "originalName": "document.pdf",
      "fileType": "pdf",
      "size": 1024000,
      "summary": "Document summary",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 10
}
```

### GET /api/files/:id/content

Get processed content of a file.

**Response:**
```json
{
  "content": {
    "text": "Extracted text content",
    "tables": [],
    "images": []
  },
  "metadata": {
    "pages": 10,
    "wordCount": 1500
  }
}
```

## Task Management

### GET /api/tasks

List all tasks for the authenticated user.

**Query Parameters:**
- `limit` (optional): Number of tasks to return (default: 20)
- `offset` (optional): Number of tasks to skip (default: 0)
- `status` (optional): Filter by task status
- `type` (optional): Filter by task type
- `sessionId` (optional): Filter by session ID

**Response:**
```json
{
  "tasks": [
    {
      "id": "task_id",
      "name": "Business Plan Creation",
      "status": "COMPLETED",
      "progress": 100,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 5
}
```

### GET /api/tasks/:id

Get detailed information about a specific task.

**Response:**
```json
{
  "task": {
    "id": "task_id",
    "name": "Business Plan Creation",
    "description": "Create a comprehensive business plan for a coffee shop",
    "status": "COMPLETED",
    "progress": 100,
    "plan": {},
    "results": {},
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "steps": [
    {
      "id": "step_id",
      "stepNumber": 1,
      "name": "Market Research",
      "status": "COMPLETED",
      "description": "Research the coffee shop market"
    }
  ]
}
```

### POST /api/tasks/:id/cancel

Cancel a running task.

**Response:**
```json
{
  "success": true
}
```

## Document Generation

### POST /api/documents/generate

Generate a document from content.

**Request Body:**
```json
{
  "type": "pdf",
  "title": "Business Plan",
  "content": "Document content here...",
  "template": "business_plan",
  "options": {
    "format": "A4",
    "includeCharts": true,
    "watermark": "CONFIDENTIAL"
  }
}
```

**Response:**
```json
{
  "document": {
    "id": "document_id",
    "type": "pdf",
    "fileName": "business_plan.pdf",
    "title": "Business Plan"
  },
  "downloadUrl": "/api/documents/document_id/download",
  "taskId": "task_id"
}
```

## Code Execution

### POST /api/code/execute

Execute code in a secure sandbox.

**Request Body:**
```json
{
  "code": "print('Hello, World!')",
  "language": "python",
  "timeout": 10000,
  "libraries": ["pandas", "numpy"]
}
```

**Response:**
```json
{
  "result": {
    "output": ["Hello, World!"],
    "errors": [],
    "result": null,
    "executionTime": 150
  },
  "executionId": "execution_id"
}
```

## WebSocket Events

### Client -> Server Events

#### join-session
Join a specific session room for real-time updates.

```json
{
  "sessionId": "session_id"
}
```

#### leave-session
Leave a session room.

```json
{
  "sessionId": "session_id"
}
```

### Server -> Client Events

#### task-progress
Real-time task progress updates.

```json
{
  "taskId": "task_id",
  "progress": 75,
  "status": "EXECUTING",
  "currentStep": {
    "stepNumber": 3,
    "name": "Data Analysis",
    "description": "Analyzing the uploaded data"
  },
  "message": "Processing data..."
}
```

#### file-processed
File processing completion notification.

```json
{
  "fileId": "file_id",
  "status": "completed",
  "result": {
    "summary": "File processed successfully",
    "extractedData": {}
  }
}
```

#### document-ready
Document generation completion notification.

```json
{
  "documentId": "document_id",
  "downloadUrl": "/api/documents/document_id/download",
  "type": "pdf"
}
```

## Error Handling

All API endpoints return consistent error responses:

```json
{
  "error": "Validation Error",
  "message": "Invalid request parameters",
  "code": "VALIDATION_ERROR",
  "details": {
    "field": "email",
    "issue": "Invalid email format"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Common Error Codes

- `VALIDATION_ERROR` - Invalid request parameters
- `AUTHENTICATION_REQUIRED` - Missing or invalid authentication token
- `AUTHORIZATION_FAILED` - Insufficient permissions
- `RESOURCE_NOT_FOUND` - Requested resource does not exist
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `INTERNAL_SERVER_ERROR` - Unexpected server error
- `SERVICE_UNAVAILABLE` - External service unavailable

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error
- `503` - Service Unavailable
