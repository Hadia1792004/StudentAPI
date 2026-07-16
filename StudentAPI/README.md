# Student Management API

## Project Description
This project is a simple RESTful API built using Node.js and Express.js. It performs CRUD (Create, Read, Update, Delete) operations on student data.

## Technologies Used
- Node.js
- Express.js
- JavaScript

## Features
- Get all students
- Get student by ID
- Add new student
- Update student
- Delete student
- Basic input validation

## API Endpoints

### GET All Students
GET /students

### GET Student By ID
GET /students/:id

### POST Student
POST /students

Example JSON:

```json
{
  "name": "Hadia",
  "age": 21,
  "course": "Computer Engineering Technology"
}
```

### PUT Student
PUT /students/:id

### DELETE Student
DELETE /students/:id

## Run Project

Install dependencies:

```bash
npm install
```

Run project:

```bash
npm start
```

Server runs at:

```
http://localhost:3000
```