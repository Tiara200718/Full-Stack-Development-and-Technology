# WEEK 03 – EXPERIMENT 03

## JavaScript – Functions, Arrays, Strings, Objects and File Handling

**Course Code:** CS23403  
**Course Name:** Full Stack Technologies  
**Experiment No.:** 01  
**Date:** 20 December 2026

---

## 1. AIM

To study and implement JavaScript concepts such as functions, arrays, strings, objects and file handling by developing an interactive Student Record Explorer web application.

## 2. OBJECTIVES

1. To understand the basic concepts of JavaScript programming.
2. To implement reusable functions.
3. To perform operations using arrays and strings.
4. To create and manipulate objects.
5. To understand JSON data format.
6. To implement file import and export operations.
7. To develop an interactive web application using JavaScript.

## 3. INTRODUCTION

JavaScript is a programming language used to make web pages interactive and dynamic. It works along with HTML and CSS to develop modern web applications.

JavaScript provides features such as functions, arrays, strings and objects to organize and process data. It also supports JSON for data exchange and browser APIs for handling files.

In this experiment, a web-based application called **Student Record Explorer** was developed to manage student academic records using JavaScript.

## 4. STUDY OF JAVASCRIPT CONCEPTS

### 4.1 Functions

**Definition:** A function is a reusable block of code designed to perform a specific task.

**Features:**
- Improves code reusability.
- Reduces code duplication.
- Accepts parameters and returns values.
- Makes programs easier to maintain.

**Example:**

```javascript
function calculateAverage(a, b) {
    return (a + b) / 2;
}

console.log(calculateAverage(80, 90));
```

**Purpose:** Functions are used to perform operations such as calculating averages, validating records and displaying results.

### 4.2 Arrays

**Definition:** An array is a data structure used to store multiple values in a single variable.

**Features:**
- Stores multiple elements.
- Uses index positions starting from zero.
- Supports methods such as push(), pop(), filter() and map().
- Allows easy data manipulation.

**Example:**

```javascript
let marks = [85, 90, 75, 95];

marks.push(88);

console.log(marks);
console.log(marks.filter(mark => mark >= 80));
```

**Purpose:** Arrays are used to store and manage multiple student records.

### 4.3 Strings

**Definition:** A string is a sequence of characters used to represent text.

**Features:**
- Supports text manipulation.
- Provides methods such as toUpperCase(), toLowerCase(), includes() and trim().
- Can be used for searching and validation.

**Example:**

```javascript
let name = "Naina Bawanthade";

console.log(name.toUpperCase());
console.log(name.includes("Naina"));
console.log(name.trim());
```

**Purpose:** Strings are used to handle student names, subjects and search operations.

### 4.4 Objects

**Definition:** An object is a collection of properties represented as key-value pairs.

**Features:**
- Stores related information together.
- Uses properties and values.
- Supports adding, modifying and accessing data.
- Represents real-world entities.

**Example:**

```javascript
let student = {
    id: 1,
    name: "Naina",
    subject: "JavaScript",
    mark: 92
};

console.log(student.name);
console.log(student.mark);
```

**Purpose:** Objects are used to represent individual student records containing ID, name, subject and marks.

### 4.5 JSON

**Definition:** JSON (JavaScript Object Notation) is a lightweight data format used to store and exchange information.

**Features:**
- Human-readable format.
- Supports structured data.
- Easy to exchange between applications.
- Provides JSON.stringify() and JSON.parse() methods.

**Example:**

```javascript
let student = {
    name: "Naina",
    mark: 92
};

let jsonData = JSON.stringify(student);

console.log(jsonData);

let convertedData = JSON.parse(jsonData);

console.log(convertedData.name);
```

**Purpose:** JSON is used to export and import student records.

### 4.6 File Handling

**Definition:** File handling in JavaScript allows web applications to read and download files using browser APIs.

**Features:**
- Reads files selected by users.
- Supports JSON file processing.
- Allows downloading generated files.
- Uses browser APIs such as File and Blob.

**Example:**

```javascript
let data = {
    name: "Naina",
    mark: 92
};

let blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
);

let url = URL.createObjectURL(blob);

let link = document.createElement("a");
link.href = url;
link.download = "student.json";
link.click();

URL.revokeObjectURL(url);
```

**Purpose:** File handling is used to import and export student records in JSON format.

## 5. PRACTICAL IMPLEMENTATION – STUDENT RECORD EXPLORER

A web-based Student Record Explorer was developed using HTML, CSS and JavaScript.

**Main Features:**

1. Add new student records.
2. Display student details dynamically.
3. Search students by name or subject.
4. Delete individual student records.
5. Calculate total students, average marks and highest marks.
6. Assign grades based on student marks.
7. Export student records as JSON files.
8. Import JSON files with data validation.
9. Reset records to the sample dataset.

## 6. TECHNOLOGIES USED

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and layout |
| JavaScript | Application logic and interactivity |
| JSON | Data exchange and file storage |
| VS Code | Code editor |
| Google Chrome | Testing the application |

## 7. WORKING OF THE APPLICATION

1. The user opens the Student Record Explorer application in a browser.
2. Student information is entered through the form.
3. JavaScript validates the input and creates a student object.
4. The student object is stored in an array.
5. The application dynamically displays the records using DOM manipulation.
6. Search and delete operations are performed using JavaScript array methods.
7. Statistical information such as average and highest marks is calculated.
8. Student records can be exported and imported using JSON files.

## 8. APPLICATIONS

- Student management systems.
- Academic record management.
- Online examination systems.
- Result processing applications.
- Data management dashboards.
- Educational web applications.

## 9. OBSERVATION

From this experiment, the fundamental concepts of JavaScript, including functions, arrays, strings, objects, JSON and file handling, were studied and implemented. An interactive Student Record Explorer application was developed to demonstrate these concepts in practical web development.

## 10. RESULT

Successfully studied and implemented JavaScript functions, arrays, strings, objects and file handling concepts by developing an interactive Student Record Explorer web application using HTML, CSS and JavaScript.
