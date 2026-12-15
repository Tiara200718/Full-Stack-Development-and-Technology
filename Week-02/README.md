# ✧ EXPERIMENT 02 ✧
## Study of React, Node.js, Angular, Express.js and MongoDB

<p align="center">
  <strong>CS23403 · FULL STACK TECHNOLOGIES</strong>
</p>

<p align="center">
  <em>Understanding the technologies that power modern web applications.</em>
</p>

<p align="center">
  💜 Explore ✦ Understand ✦ Install ✦ Implement
</p>

---

<h2><span style="color:#A78BFA;">01. AIM</span></h2>

To study React, Node.js, Angular, Express.js and MongoDB, understand their purposes and functions, learn their installation procedures, and explore how these technologies work together in full stack web application development.

<h2><span style="color:#C4B5FD;">02. OBJECTIVES</span></h2>

- To understand the concepts and features of React and Angular.
- To study Node.js and its role in server-side development.
- To understand Express.js and its use in creating web servers and APIs.
- To study MongoDB and its database management capabilities.
- To install and configure the required development environments.
- To understand the communication between frontend, backend and database.
- To explore how these technologies are used in real-world applications.

---

<h2><span style="color:#A78BFA;">03. INTRODUCTION</span></h2>

Full Stack Development involves designing and developing both the frontend and backend of a web application, along with managing its database.

Modern web applications use different technologies to handle user interfaces, application logic, server communication and data storage.

The five technologies studied in this experiment are:

| Technology | Description |
|:---|:---|
| **React** | A JavaScript library used to build interactive user interfaces. |
| **Node.js** | A JavaScript runtime environment used to execute JavaScript outside the browser. |
| **Angular** | A frontend web application framework used to develop dynamic applications. |
| **Express.js** | A backend web framework used with Node.js to create servers and APIs. |
| **MongoDB** | A NoSQL database used to store and manage application data. |

---

<h2><span style="color:#C4B5FD;">04. STUDY OF TECHNOLOGIES</span></h2>

### <span style="color:#67E8F9;">4.1 REACT</span>

**Introduction**

React is an open-source JavaScript library used to create interactive and dynamic user interfaces. It is developed and maintained by Meta and the React community.

**Purpose**

- To develop interactive web pages.
- To create reusable UI components.
- To manage changing application data.
- To build single-page applications.
- To improve frontend development.

**Important Features**

1. **Components:** Divide the user interface into reusable parts.
2. **JSX:** Allows HTML-like syntax inside JavaScript.
3. **Props:** Pass data between components.
4. **State:** Manages changing data within components.
5. **Virtual DOM:** Helps React efficiently update the user interface.

**Installation Procedure**

React applications can be created using Vite.

**Step 1:** Install Node.js and npm.

**Step 2:** Open Command Prompt or VS Code terminal.

**Step 3:** Create a React application.

```cmd
npm create vite@latest my-react-app
```

**Step 4:** Select the following options:

- Framework: React
- Variant: JavaScript

**Step 5:** Navigate into the project.

```cmd
cd my-react-app
```

**Step 6:** Install dependencies.

```cmd
npm install
```

**Step 7:** Start the development server.

```cmd
npm run dev
```

**Step 8:** Open the displayed local URL in the browser, usually:

```text
http://localhost:5173
```

**Functions of React**

- Creates user interface components.
- Displays dynamic content.
- Handles user interactions.
- Updates the interface when data changes.
- Communicates with backend APIs.

---

### <span style="color:#C4B5FD;">4.2 NODE.JS</span>

**Introduction**

Node.js is an open-source, cross-platform JavaScript runtime environment. It allows developers to execute JavaScript outside a web browser.

It is commonly used for backend development and server-side programming.

**Purpose**

- To execute JavaScript on the server.
- To develop backend applications.
- To handle client requests.
- To communicate with databases.
- To build scalable network applications.

**Important Features**

1. **Asynchronous Programming:** Handles operations without unnecessarily blocking execution.
2. **Event-Driven Architecture:** Responds to events and requests.
3. **Non-Blocking I/O:** Allows multiple operations to be handled efficiently.
4. **NPM:** Provides packages and libraries required for development.
5. **Cross-Platform:** Supports Windows, Linux and macOS.

**Installation Procedure**

**Step 1:** Visit the official website.

https://nodejs.org/en/download/

**Step 2:** Download the Windows LTS installer.

**Step 3:** Run the installer and follow the installation instructions.

**Step 4:** Open Command Prompt.

**Step 5:** Verify the installation.

```cmd
node -v
```

**Step 6:** Check the npm version.

```cmd
npm -v
```

If version numbers appear, Node.js and npm are installed successfully.

**Functions of Node.js**

- Executes JavaScript outside the browser.
- Creates backend services.
- Handles HTTP requests and responses.
- Manages asynchronous operations.
- Supports API development.
- Provides the runtime environment for Express.js.

---

### <span style="color:#E879F9;">4.3 ANGULAR</span>

**Introduction**

Angular is an open-source frontend web application framework maintained by Google. It is used to develop dynamic, structured and scalable web applications.

Angular primarily uses TypeScript for application development.

**Purpose**

- To develop dynamic web applications.
- To create reusable components.
- To organize large frontend projects.
- To manage application data.
- To build single-page applications.

**Important Features**

1. **Components:** Build different parts of the application.
2. **Data Binding:** Connects application data with the user interface.
3. **Directives:** Modify the appearance and behavior of HTML elements.
4. **Dependency Injection:** Provides required services to application components.
5. **Routing:** Allows navigation between different application pages.
6. **Services:** Share data and application logic between components.

**Installation Procedure**

**Step 1:** Ensure Node.js and npm are installed.

**Step 2:** Open Command Prompt.

**Step 3:** Install Angular CLI.

```cmd
npm install -g @angular/cli
```

**Step 4:** Verify Angular installation.

```cmd
ng version
```

**Step 5:** Create a new Angular project.

```cmd
ng new my-angular-app
```

**Step 6:** Navigate into the project.

```cmd
cd my-angular-app
```

**Step 7:** Start the Angular development server.

```cmd
ng serve --open
```

**Step 8:** The application opens in the browser, usually at:

```text
http://localhost:4200
```

**Functions of Angular**

- Creates structured user interfaces.
- Manages application components.
- Provides navigation through routing.
- Handles user input and events.
- Connects frontend applications with backend APIs.
- Supports large-scale web application development.

---

### <span style="color:#67E8F9;">4.4 EXPRESS.JS</span>

**Introduction**

Express.js is a lightweight and flexible web application framework built on Node.js. It simplifies the process of creating web servers and REST APIs.

**Purpose**

- To create backend web applications.
- To handle HTTP requests and responses.
- To develop RESTful APIs.
- To connect frontend applications with databases.
- To manage application routes and middleware.

**Important Features**

1. **Routing:** Defines different URL paths and their operations.
2. **Middleware:** Processes requests before sending responses.
3. **HTTP Methods:** Supports GET, POST, PUT and DELETE.
4. **API Development:** Creates endpoints for frontend communication.
5. **Database Integration:** Connects applications with databases.

**Installation Procedure**

**Step 1:** Ensure Node.js and npm are installed.

**Step 2:** Create a project folder.

```cmd
mkdir express-app
```

**Step 3:** Navigate into the folder.

```cmd
cd express-app
```

**Step 4:** Initialize the Node.js project.

```cmd
npm init -y
```

**Step 5:** Install Express.js.

```cmd
npm install express
```

**Step 6:** Create a file named `app.js`.

**Step 7:** Add the following program.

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

**Step 8:** Run the application.

```cmd
node app.js
```

**Step 9:** Open the browser.

```text
http://localhost:3000
```

The message "Welcome to Express.js!" will be displayed.

**Functions of Express.js**

- Creates web servers.
- Handles incoming requests.
- Defines application routes.
- Processes requests using middleware.
- Sends responses to clients.
- Connects backend applications with databases.

---

### <span style="color:#C4B5FD;">4.5 MONGODB</span>

**Introduction**

MongoDB is an open-source NoSQL document-oriented database management system. It stores data in flexible, JSON-like BSON documents instead of traditional relational tables.

**Purpose**

- To store application data.
- To retrieve information efficiently.
- To manage large amounts of data.
- To perform CRUD operations.
- To support flexible data structures.

**Important Features**

1. **Document-Based Storage:** Stores information in BSON documents.
2. **Collections:** Groups related documents.
3. **Flexible Schema:** Allows documents in a collection to have different structures.
4. **Indexing:** Improves data retrieval performance.
5. **Scalability:** Supports horizontal scaling.
6. **CRUD Operations:** Supports Create, Read, Update and Delete.

**Installation Procedure (Windows)**

**Step 1:** Visit the MongoDB official website.

https://www.mongodb.com/try/download/community

**Step 2:** Select:

- Version: MongoDB Community Server
- Platform: Windows
- Package: MSI

**Step 3:** Download and run the installer.

**Step 4:** Choose Complete Installation.

**Step 5:** Select the option to install MongoDB as a Windows Service.

**Step 6:** Complete the installation.

**Step 7:** Install MongoDB Shell (mongosh) separately if it is not already installed.

https://www.mongodb.com/try/download/shell

**Step 8:** Open Command Prompt and verify:

```cmd
mongod --version
```

```cmd
mongosh --version
```

**Step 9:** Connect to the local MongoDB server.

```cmd
mongosh
```

**Step 10:** Create a database.

```javascript
use collegeDB
```

**Step 11:** Insert a document.

```javascript
db.students.insertOne({
    name: "Naina",
    department: "CSE",
    year: 2
})
```

**Step 12:** Display the stored documents.

```javascript
db.students.find()
```

**Functions of MongoDB**

- Stores data in documents.
- Organizes documents into collections.
- Inserts new records.
- Retrieves stored records.
- Updates existing records.
- Deletes unwanted records.

---

<h2><span style="color:#A78BFA;">05. COMPARISON OF TECHNOLOGIES</span></h2>

| Technology | Category | Main Purpose |
|:---|:---|:---|
| React | Frontend Library | Building user interfaces |
| Node.js | Runtime Environment | Executing JavaScript on the server |
| Angular | Frontend Framework | Building dynamic web applications |
| Express.js | Backend Framework | Creating servers and APIs |
| MongoDB | NoSQL Database | Storing and managing data |

---

<h2><span style="color:#C4B5FD;">06. HOW THESE TECHNOLOGIES CONNECT IN DEVELOPMENT</span></h2>

Full Stack Development involves communication between the frontend, backend and database.

**Architecture of MERN Stack**

MERN stands for:

- **M** – MongoDB
- **E** – Express.js
- **R** – React
- **N** – Node.js

**Architecture Diagram**

```text
          USER
            |
            v
     REACT FRONTEND
            |
            | HTTP REQUEST
            v
      EXPRESS.JS API
            |
            v
         NODE.JS
            |
            v
         MONGODB
            |
            | DATABASE RESPONSE
            v
      EXPRESS.JS API
            |
            v
     REACT FRONTEND
            |
            v
       DISPLAY RESULT
```

**Explanation of Connection**

**Step 1 – Frontend:**

React creates the user interface where users enter information and interact with the application.

**Step 2 – Request:**

React sends an HTTP request to the backend through an API.

**Step 3 – Backend:**

Express.js receives the request and processes the required operation using Node.js.

**Step 4 – Database:**

The backend communicates with MongoDB to insert, retrieve, update or delete information.

**Step 5 – Response:**

MongoDB returns the requested data to the backend.

**Step 6 – Display:**

The backend sends a response to React, which updates and displays the information to the user.

**Architecture of MEAN Stack**

MEAN stands for:

- **M** – MongoDB
- **E** – Express.js
- **A** – Angular
- **N** – Node.js

The working process is similar to MERN, but Angular is used instead of React for frontend development.

---

<h2><span style="color:#E879F9;">07. FUNCTIONS OF EACH TECHNOLOGY IN A WEB APPLICATION</span></h2>

Consider an online student registration system.

| Technology | Function in the Application |
|:---|:---|
| React / Angular | Displays the registration form |
| Node.js | Executes backend JavaScript |
| Express.js | Receives and processes registration requests |
| MongoDB | Stores student registration details |

**Example Workflow**

1. A student enters their name, department and email.
2. The frontend collects the information.
3. The frontend sends the details to an API.
4. Express.js receives the request.
5. Node.js executes the backend logic.
6. MongoDB stores the student information.
7. The backend sends a success response.
8. The frontend displays the confirmation message.

---

<h2><span style="color:#67E8F9;">08. IMPORTANT TERMS</span></h2>

| Term | Explanation |
|:---|:---|
| Frontend | The visible part of a website |
| Backend | The server-side part of an application |
| Runtime | An environment that executes programs |
| Framework | A structure providing tools for application development |
| Library | A collection of reusable code |
| API | A mechanism that allows applications to communicate |
| Middleware | Software that processes requests and responses |
| Database | A system used to store and manage information |
| CRUD | Create, Read, Update and Delete |
| REST | An architectural style for designing web APIs |
| NPM | Node Package Manager |

---

<h2><span style="color:#C4B5FD;">09. APPLICATIONS IN REAL-WORLD DEVELOPMENT</span></h2>

These technologies are used in various types of applications:

- E-commerce websites.
- Student management systems.
- Online banking applications.
- Social networking platforms.
- Content management systems.
- Real-time dashboards.
- Online booking applications.
- Learning management systems.

---

<h2><span style="color:#A78BFA;">10. RESULT</span></h2>

Thus, React, Node.js, Angular, Express.js and MongoDB were studied successfully. Their installation procedures, purposes, important features and functions were understood. The integration of frontend, backend and database technologies through MEAN and MERN stack architectures was also studied.

---

<h2><span style="color:#E879F9;">11. REFERENCES</span></h2>

1. [React Official Documentation](https://react.dev/learn)
2. [Node.js Official Website](https://nodejs.org/)
3. [Angular Official Documentation](https://angular.dev/)
4. [Express.js Official Documentation](https://expressjs.com/)
5. [MongoDB Official Documentation](https://www.mongodb.com/docs/)

---

<p align="center">
  <strong>✦ END OF EXPERIMENT 02 ✦</strong>
</p>

<p align="center">
  <em>Learning today, building tomorrow. ♡</em>
</p>
