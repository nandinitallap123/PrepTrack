
# PrepTrack REST API Design

## Base URL

http://localhost:8080/api

## 1. Task APIs

### Get All Tasks
Method: GET
Endpoint: /tasks

Purpose:
Retrieve all preparation tasks.

### Get Task By ID
Method: GET
Endpoint: /tasks/{id}

Purpose:
Retrieve one task.

### Create Task
Method: POST
Endpoint: /tasks

Request Body:
{
  "subject": "Java",
  "task": "Practice OOP",
  "completed": false
}

Purpose:
Create a new preparation task.

### Update Task
Method: PUT
Endpoint: /tasks/{id}

Purpose:
Update task information.

### Delete Task
Method: DELETE
Endpoint: /tasks/{id}

Purpose:
Delete a preparation task.

## 2. Authentication APIs

### Register
Method: POST
Endpoint: /auth/register

### Login
Method: POST
Endpoint: /auth/login

## 3. User APIs

### Get User Profile
Method: GET
Endpoint: /users/me

## 4. Quiz APIs

### Save Quiz Result
Method: POST
Endpoint: /quiz/results

### Get Quiz Results
Method: GET
Endpoint: /quiz/results
