
/* ==========================================
   STUDENT RECORD EXPLORER
   JavaScript Experiment Lab

   Concepts:
   1. Functions
   2. Arrays
   3. Strings
   4. Objects
   5. File Handling
========================================== */


/* ==========================================
   1. SAMPLE STUDENT DATA (ARRAYS + OBJECTS)
========================================== */

const sampleStudents = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Arjun", subject: "Chemistry", mark: 88 },
    { id: 5, name: "Meera", subject: "Computer Science", mark: 95 }
];

// Array stores multiple student objects.
let students = sampleStudents.map(student => ({ ...student }));

let nextId = 6;


/* ==========================================
   2. DOM ELEMENT REFERENCES
========================================== */

const studentForm = document.getElementById("studentForm");

const nameInput = document.getElementById("studentName");
const subjectInput = document.getElementById("studentSubject");
const markInput = document.getElementById("studentMark");

const searchInput = document.getElementById("searchInput");

const tableBody = document.getElementById("studentTableBody");

const totalStudents = document.getElementById("totalStudents");
const averageMarks = document.getElementById("averageMarks");
const highestMarks = document.getElementById("highestMarks");
const topGrade = document.getElementById("topGrade");

const recordCount = document.getElementById("recordCount");
const emptyMessage = document.getElementById("emptyMessage");

const exportBtn = document.getElementById("exportBtn");
const importFile = document.getElementById("importFile");
const resetBtn = document.getElementById("resetBtn");

const statusMessage = document.getElementById("statusMessage");


/* ==========================================
   3. FUNCTIONS - GRADE CALCULATION
========================================== */

// Returns a grade based on student marks.

function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}


/* ==========================================
   4. FUNCTIONS - SUMMARY CALCULATIONS
========================================== */

// Calculate average marks using reduce().

function calculateAverage() {

    if (students.length === 0) {
        return 0;
    }

    const total = students.reduce(
        (sum, student) => sum + student.mark,
        0
    );

    return total / students.length;
}


// Find the highest mark using reduce().

function findHighestMark() {

    if (students.length === 0) {
        return 0;
    }

    return students.reduce(
        (highest, student) =>
            Math.max(highest, student.mark),
        0
    );
}


// Find the best grade.

function findTopGrade() {

    if (students.length === 0) {
        return "--";
    }

    const highest = findHighestMark();

    return getGrade(highest);
}


/* ==========================================
   5. FUNCTIONS - DISPLAY SUMMARY
========================================== */

function updateStatistics() {

    totalStudents.textContent = students.length;

    averageMarks.textContent =
        calculateAverage().toFixed(2);

    highestMarks.textContent =
        findHighestMark();

    topGrade.textContent =
        findTopGrade();

    recordCount.textContent =
        `${students.length} records`;
}


/* ==========================================
   6. ARRAYS - DISPLAY STUDENT RECORDS
========================================== */

// Creates table elements safely using DOM methods.

function renderStudents(records = students) {

    tableBody.replaceChildren();

    records.forEach(student => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = `#${student.id}`;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;
        nameCell.className = "student-name";

        const subjectCell = document.createElement("td");
        subjectCell.textContent = student.subject;

        const markCell = document.createElement("td");
        markCell.textContent = student.mark;

        const gradeCell = document.createElement("td");

        const gradeBadge = document.createElement("span");
        gradeBadge.className = "grade-badge";
        gradeBadge.textContent = getGrade(student.mark);

        gradeCell.appendChild(gradeBadge);

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.id = student.id;
        deleteButton.setAttribute(
            "aria-label",
            `Delete ${student.name}`
        );

        actionCell.appendChild(deleteButton);

        row.append(
            idCell,
            nameCell,
            subjectCell,
            markCell,
            gradeCell,
            actionCell
        );

        tableBody.appendChild(row);

    });

    emptyMessage.hidden = records.length !== 0;

    updateStatistics();
}


/* ==========================================
   7. FUNCTIONS - ADD STUDENT
========================================== */

function addStudent(name, subject, mark) {

    // Create a student object.

    const newStudent = {
        id: nextId,
        name: name,
        subject: subject,
        mark: mark
    };

    // Add the object to the students array.

    students.push(newStudent);

    nextId++;

    renderStudents();

    showMessage("Student added successfully!");

}


/* ==========================================
   8. FORM VALIDATION
========================================== */

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const subject = subjectInput.value.trim();
    const markValue = markInput.value;

    const mark = Number(markValue);

    if (!name || !subject || !markValue) {
        showMessage("Please fill in all fields.", true);
        return;
    }

    if (!Number.isInteger(mark) || mark < 0 || mark > 100) {
        showMessage("Marks must be a whole number from 0 to 100.", true);
        return;
    }

    if (name.length > 60 || subject.length > 60) {
        showMessage("Name and subject must not exceed 60 characters.", true);
        return;
    }

    addStudent(name, subject, mark);

    studentForm.reset();

});


/* ==========================================
   9. STRINGS - SEARCH STUDENTS
========================================== */

searchInput.addEventListener("input", function() {

    // Remove extra spaces and standardise case.

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    // Filter the student array.

    const filteredStudents = students.filter(student => {

        const studentName = student.name.toLowerCase();
        const studentSubject = student.subject.toLowerCase();

        // includes() checks whether text matches.

        return studentName.includes(searchText) ||
               studentSubject.includes(searchText);

    });

    renderStudents(filteredStudents);

});


/* ==========================================
   10. ARRAYS - DELETE STUDENT
========================================== */

tableBody.addEventListener("click", function(event) {

    const button = event.target.closest(".delete-btn");

    if (!button) return;

    const id = Number(button.dataset.id);

    const student = students.find(
        item => item.id === id
    );

    if (!student) return;

    const confirmed = confirm(
        `Delete the record of ${student.name}?`
    );

    if (!confirmed) return;

    // filter() creates a new array without the selected student.

    students = students.filter(
        item => item.id !== id
    );

    renderStudents(getFilteredStudents());

    showMessage("Student record deleted successfully!");

});


// Reapply the current search after deletion.

function getFilteredStudents() {

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    return students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.subject.toLowerCase().includes(searchText)
    );
}


/* ==========================================
   11. FILE HANDLING - EXPORT JSON
========================================== */

function exportStudents() {

    if (students.length === 0) {
        showMessage("No student records available to export.", true);
        return;
    }

    // Convert JavaScript objects into JSON text.

    const jsonText = JSON.stringify(students, null, 2);

    // Create downloadable file content.

    const blob = new Blob(
        [jsonText],
        { type: "application/json" }
    );

    // Generate a temporary download URL.

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.json";

    document.body.appendChild(link);
    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");

}

exportBtn.addEventListener("click", exportStudents);


/* ==========================================
   12. FILE HANDLING - IMPORT JSON
========================================== */

// Validate the imported student data.

function validateImportedRecords(records) {

    if (!Array.isArray(records) || records.length > 1000) {
        return false;
    }

    const ids = new Set();

    return records.every(student => {

        if (!student || typeof student !== "object" ||
            Array.isArray(student)) {
            return false;
        }

        const valid =
            Number.isSafeInteger(student.id) &&
            student.id > 0 &&
            typeof student.name === "string" &&
            student.name.trim().length > 0 &&
            student.name.trim().length <= 60 &&
            typeof student.subject === "string" &&
            student.subject.trim().length > 0 &&
            student.subject.trim().length <= 60 &&
            Number.isInteger(student.mark) &&
            student.mark >= 0 &&
            student.mark <= 100 &&
            !ids.has(student.id);

        if (valid) {
            ids.add(student.id);
        }

        return valid;

    });

}


// Read the selected JSON file.

importFile.addEventListener("change", async function(event) {

    const file = event.target.files[0];

    if (!file) return;

    try {

        if (file.size > 1024 * 1024) {
            throw new Error("File size must be less than 1 MB.");
        }

        // Read file content as text.

        const text = await file.text();

        // Convert JSON text into JavaScript objects.

        const importedRecords = JSON.parse(text);

        // Validate before replacing existing records.

        if (!validateImportedRecords(importedRecords)) {
            throw new Error("Invalid student data format.");
        }

        students = importedRecords.map(student => ({
            id: student.id,
            name: student.name.trim(),
            subject: student.subject.trim(),
            mark: student.mark
        }));

        nextId = students.reduce(
            (maxId, student) => Math.max(maxId, student.id),
            0
        ) + 1;

        searchInput.value = "";

        renderStudents();

        showMessage("JSON records imported successfully!");

    } catch (error) {

        showMessage(error.message === "Unexpected end of JSON input" ||
                    error instanceof SyntaxError
                    ? "Invalid JSON file. Please select a valid file."
                    : error.message, true);

    } finally {

        // Allows the same file to be selected again.

        importFile.value = "";

    }

});


/* ==========================================
   13. RESET SAMPLE DATA
========================================== */

resetBtn.addEventListener("click", function() {

    const confirmed = confirm(
        "Are you sure you want to reset all records to sample data?"
    );

    if (!confirmed) return;

    students = sampleStudents.map(student => ({ ...student }));

    nextId = 6;

    searchInput.value = "";

    renderStudents();

    showMessage("Sample student records restored!");

});


/* ==========================================
   14. STATUS MESSAGE FUNCTION
========================================== */

function showMessage(message, isError = false) {

    statusMessage.textContent = message;

    statusMessage.style.color = isError
        ? "#e45463"
        : "#159c70";

}


/* ==========================================
   15. INITIALISE APPLICATION
========================================== */

// Display sample records when the page opens.

renderStudents();

console.log("Student Record Explorer initialized.");
console.log("Total sample students:", students.length);