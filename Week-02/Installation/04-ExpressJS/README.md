# Express.js Installation and Practical

## 1. Introduction

Express.js is a lightweight web application framework for Node.js. It is used to develop web servers and APIs easily.

## 2. Installation

A new project folder was created using Command Prompt.

**Commands:**

```cmd
mkdir express-app
cd express-app
npm init -y
```

Express.js was installed using npm.

```cmd
npm install express
```

## 3. Program Development

A JavaScript file named `app.js` was created using Notepad.

**Program:**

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

## 4. Program Execution

The application was executed using the following command:

```cmd
node app.js
```

The server runs at:

`http://localhost:3000/`

## 5. Installation and Output Screenshot

### Express.js Installation

![Express.js Installation](express-installation.png)

### Express.js Application Output

![Express.js Output](express-output.png)

## 6. Result

Thus, Express.js was installed successfully, and a web server was created and executed using Node.js and Express.js.
