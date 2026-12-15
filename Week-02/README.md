# WEEK 02 – EXPERIMENT 02

## Study of React, Node.js, Angular, Express.js and MongoDB

**Course Code:** CS23403  
**Course Name:** Full Stack Technologies  
**Experiment No.:** 02  
**Date:** 14 December 2026

---

## 1. AIM

To study React, Node.js, Angular, Express.js and MongoDB, understand their purposes and features, learn their installation procedures, and understand how they are used together in full stack web development.

## 2. OBJECTIVES

1. To understand the basic concepts of React, Node.js, Angular, Express.js and MongoDB.
2. To study the features and functions of each technology.
3. To learn the installation and setup procedures.
4. To understand the role of frontend, backend and database technologies.
5. To study how these technologies communicate in a full stack application.

## 3. INTRODUCTION

Full stack development involves building both the frontend and backend of a web application along with managing its database. Different technologies are used to perform these tasks.

React and Angular are used to develop user interfaces. Node.js provides a JavaScript runtime environment for server-side development. Express.js is a framework used to build backend applications and APIs. MongoDB is a NoSQL database used to store and manage application data.

## 4. STUDY OF TECHNOLOGIES

### 4.1 React

**Definition:** React is a JavaScript library used to build interactive and reusable user interfaces.

**Features:**
- Component-based architecture.
- Virtual DOM for efficient updates.
- Reusable UI components.
- Supports JSX.
- Uses props and state to manage data.

**Installation:**

```bash
npm create vite@latest my-react-app
cd my-react-app
npm install
npm run dev
```

**Purpose:** React is mainly used to develop the frontend of web applications.

### 4.2 Node.js

**Definition:** Node.js is an open-source JavaScript runtime environment that allows JavaScript to execute outside a web browser.

**Features:**
- Asynchronous programming.
- Event-driven architecture.
- Non-blocking I/O operations.
- Supports npm packages.
- Suitable for scalable applications.

**Installation:**

Download and install the LTS version from the official website.

Verify the installation:

```bash
node -v
npm -v
```

**Purpose:** Node.js is used to execute JavaScript on the server side.

### 4.3 Angular

**Definition:** Angular is a TypeScript-based web application framework developed by Google.

**Features:**
- Component-based architecture.
- Two-way data binding.
- Dependency injection.
- Routing support.
- Built-in directives and services.

**Installation:**

```bash
npm install -g @angular/cli
ng version
ng new my-angular-app
cd my-angular-app
ng serve --open
```

**Purpose:** Angular is used to develop dynamic and structured web applications.

### 4.4 Express.js

**Definition:** Express.js is a lightweight web application framework for Node.js used to develop web servers and APIs.

**Features:**
- Routing support.
- Middleware functionality.
- HTTP request handling.
- REST API development.
- Simplifies backend development.

**Installation:**

```bash
mkdir express-app
cd express-app
npm init -y
npm install express
```

Create a file named `app.js` and add the following code:

```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Express.js!');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

Run the application:

```bash
node app.js
```

**Purpose:** Express.js is used to create backend services, handle requests and develop APIs.

### 4.5 MongoDB

**Definition:** MongoDB is a NoSQL database that stores data in flexible, JSON-like documents called BSON documents.

**Features:**
- Document-oriented database.
- Flexible schema.
- Supports CRUD operations.
- Indexing for faster queries.
- Scalable data storage.

**Installation:**

1. Download MongoDB Community Server from the official website.
2. Install MongoDB on the system.
3. Install MongoDB Shell (mongosh) separately if required.
4. Verify the installation:

```bash
mongod --version
mongosh --version
```

Connect to MongoDB:

```bash
mongosh
```

Create a database and insert a document:

```javascript
use collegeDB

db.students.insertOne({
    name: "Naina",
    department: "CSE",
    year: 2
})

db.students.find()
```

**Purpose:** MongoDB is used to store, retrieve and manage application data.

## 5. COMPARISON OF TECHNOLOGIES

| Technology | Type | Main Purpose |
|---|---|---|
| React | JavaScript Library | Frontend development |
| Node.js | Runtime Environment | Server-side JavaScript |
| Angular | Web Framework | Frontend development |
| Express.js | Backend Framework | Server and API development |
| MongoDB | NoSQL Database | Data storage |

## 6. WORKING OF FULL STACK TECHNOLOGIES

A full stack application works through communication between the frontend, backend and database.

1. The user interacts with the frontend developed using React or Angular.
2. The frontend sends requests to the backend.
3. Node.js executes the server-side JavaScript code.
4. Express.js handles HTTP requests and routes.
5. The backend communicates with MongoDB to store or retrieve data.
6. The server sends the response back to the frontend.
7. The frontend displays the result to the user.

## 7. APPLICATIONS

- E-commerce websites.
- Student management systems.
- Online banking applications.
- Social media platforms.
- Online booking systems.
- Content management systems.

## 8. OBSERVATION

From this experiment, the different technologies used in full stack development were studied. React and Angular were understood as frontend technologies, Node.js as a JavaScript runtime environment, Express.js as a backend framework, and MongoDB as a NoSQL database
