# MongoDB Installation and Practical

## 1. Introduction

MongoDB is a NoSQL database management system used to store and manage data in flexible, JSON-like documents called BSON documents.

## 2. Installation

MongoDB Community Server was downloaded and installed on the system.

MongoDB Shell (`mongosh`) was also installed to interact with the database through Command Prompt.

## 3. Version Verification

The MongoDB installation was checked using the following commands:

```cmd
mongod --version
mongosh --version
```

## 4. Database Creation

The MongoDB Shell was opened using the following command:

```cmd
mongosh
```

A database named `collegeDB` was created.

```javascript
use collegeDB
```

## 5. Data Insertion

A collection named `students` was created, and student details were inserted.

**Command:**

```javascript
db.students.insertOne({
    name: "Naina",
    department: "CSE",
    year: 2
})
```

## 6. Data Retrieval

The inserted student details were displayed using the following command:

```javascript
db.students.find()
```

## 7. Installation and Output Screenshot

### MongoDB Installation

![MongoDB Installation](mongodb-installation.png)

### MongoDB Database Output

![MongoDB Output](mongodb-output.png)

## 8. Result

Thus, MongoDB installation was verified successfully, a database was created, and student records were inserted and retrieved using MongoDB Shell.
