# Full Stack Technologies – Lab Journal

**Course Code:** CS23403  
**Course Name:** Full Stack Technologies  
**Department:** Computer Science and Engineering  
**Institution:** MIT Campus, Anna University

---

## Experiment 1: Installation of Full Stack Development Tools

**Date:** 14-12-2026

### Aim
To install and configure the required software tools for full stack web development.

### Software Requirements
- Visual Studio Code
- Node.js
- MongoDB Community Server
- MongoDB Shell (mongosh)
- Express.js
- Angular CLI

### Procedure
1. Installed Visual Studio Code.
2. Installed Node.js and npm.
3. Installed MongoDB Community Server and MongoDB Shell.
4. Installed Express.js using `npm install express`.
5. Installed Angular CLI using `npm install -g @angular/cli`.

### Result
Successfully installed and configured the essential tools required for full stack web development.

---

## Experiment 2: Node.js Program Execution

**Date:** 14-12-2026

### Aim
To execute JavaScript programs using Node.js.

### Program
```javascript
console.log("Hello! Welcome to Node.js and Express.");
```

### Output
```text
Hello! Welcome to Node.js and Express.
```

### Result
Successfully executed a JavaScript program using Node.js.

---

## Experiment 3: Express.js Server Creation

**Date:** 14-12-2026

### Aim
To create and run a basic web server using Express.js.

### Program
```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello! My first Express Server is running.');
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
```

### Output
```text
Server running at http://localhost:3000
```

### Result
Successfully created and executed a basic Express.js web server.
