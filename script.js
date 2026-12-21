
// ======================================
// 1. SAMPLE STUDENT DATA (ARRAY + OBJECT)
// ======================================

const sampleStudents = [
    { id: 1, name: "Bagavath", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Arun", subject: "Chemistry", mark: 65 }
];

let students = loadStudents();
let editingId = null;


// ======================================
// 2. FUNCTIONS
// ======================================

// Calculate grade
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}


// Calculate average
function getAverage() {
    if (students.length === 0) return 0;

    const total = students.reduce(
        (sum, student) => sum + student.mark, 0
    );

    return (total / students.length).toFixed(2);
}


// Find highest mark
function getHighestMark() {
    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}


// ======================================
// 3. LOCAL STORAGE (SAVE DATA)
// ======================================

function saveStudents() {
    localStorage.setItem(
        "studentRecords",
        JSON.stringify(students)
    );
}

function loadStudents() {
    const savedData = localStorage.getItem("studentRecords");

    if (savedData === null) {
        return [...sampleStudents];
    }

    try {
        const records = JSON.parse(savedData);

        if (!Array.isArray(records)) {
            throw new Error("Invalid data");
        }

        return records;
    } catch (error) {
        alert("Saved student data is invalid. Sample data loaded.");
        return [...sampleStudents];
    }
}


// ======================================
// 4. DISPLAY STUDENT RECORDS
// ======================================

function displayStudents() {

    const list = document.getElementById("studentList");
    const searchText = document.getElementById("search")
        .value.trim().toLowerCase();

    const sortValue = document.getElementById("sort").value;

    // Filter records using search text
    let filteredStudents = students.filter(student => {

        return student.name.toLowerCase().includes(searchText) ||
               student.subject.toLowerCase().includes(searchText);
    });

    // Sort records
    if (sortValue === "name") {
        filteredStudents.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (sortValue === "mark") {
        filteredStudents.sort((a, b) => b.mark - a.mark);
    }

    list.innerHTML = "";

    if (filteredStudents.length === 0) {
        list.innerHTML = `
            <tr>
                <td colspan="6">No student records found</td>
            </tr>
        `;
    }

    filteredStudents.forEach(student => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const subjectCell = document.createElement("td");
        subjectCell.textContent = student.subject;

        const markCell = document.createElement("td");
        markCell.textContent = student.mark;

        const gradeCell = document.createElement("td");
        gradeCell.textContent = getGrade(student.mark);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.append(editButton, deleteButton);

        row.append(
            idCell, nameCell, subjectCell,
            markCell, gradeCell, actionCell
        );

        list.appendChild(row);
    });

    updateDashboard();
}


// ======================================
// 5. UPDATE DASHBOARD
// ======================================

function updateDashboard() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMark").textContent =
        getAverage();

    document.getElementById("highestMark").textContent =
        getHighestMark();
}


// ======================================
// 6. ADD AND EDIT STUDENT
// ======================================

document.getElementById("studentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name")
            .value.trim();

        const subject = document.getElementById("subject")
            .value.trim();

        const mark = Number(
            document.getElementById("mark").value
        );

        if (!name || !subject || !Number.isInteger(mark)
            || mark < 0 || mark > 100) {

            showMessage("Enter valid student details.");
            return;
        }

        if (editingId !== null) {

            const student = students.find(
                student => student.id === editingId
            );

            if (student) {
                student.name = name;
                student.subject = subject;
                student.mark = mark;
            }

            editingId = null;
            document.querySelector(
                "#studentForm button"
            ).textContent = "Add Student";

            showMessage("Student updated successfully!");

        } else {

            const newStudent = {
                id: Date.now(),
                name: name,
                subject: subject,
                mark: mark
            };

            students.push(newStudent);

            showMessage("Student added successfully!");
        }

        saveStudents();
        displayStudents();

        this.reset();
    });


// ======================================
// 7. EDIT STUDENT
// ======================================

function editStudent(id) {

    const student = students.find(
        student => student.id === id
    );

    if (!student) return;

    document.getElementById("name").value = student.name;
    document.getElementById("subject").value = student.subject;
    document.getElementById("mark").value = student.mark;

    editingId = id;

    document.querySelector(
        "#studentForm button"
    ).textContent = "Update Student";

    document.getElementById("name").focus();
}


// ======================================
// 8. DELETE STUDENT
// ======================================

function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    students = students.filter(
        student => student.id !== id
    );

    if (editingId === id) {
        editingId = null;
        document.getElementById("studentForm").reset();

        document.querySelector(
            "#studentForm button"
        ).textContent = "Add Student";
    }

    saveStudents();
    displayStudents();

    showMessage("Student deleted successfully!");
}


// ======================================
// 9. SEARCH AND SORT
// ======================================

document.getElementById("search")
    .addEventListener("input", displayStudents);

document.getElementById("sort")
    .addEventListener("change", displayStudents);


// ======================================
// 10. EXPORT JSON FILE
// ======================================

document.getElementById("exportBtn")
    .addEventListener("click", function() {

        const jsonText = JSON.stringify(students, null, 2);

        const blob = new Blob([jsonText], {
            type: "application/json"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "student-records.json";

        link.click();

        URL.revokeObjectURL(url);

        showMessage("JSON file exported successfully!");
    });


// ======================================
// 11. IMPORT JSON FILE
// ======================================

document.getElementById("importBtn")
    .addEventListener("click", function() {

        document.getElementById("fileInput").click();
    });


document.getElementById("fileInput")
    .addEventListener("change", async function(event) {

        const file = event.target.files[0];

        if (!file) return;

        try {

            const text = await file.text();

            const records = JSON.parse(text);

            // Validate imported data
            if (!Array.isArray(records)) {
                throw new Error("JSON must contain an array.");
            }

            const validRecords = records.every(student => {

                return student &&
                    Number.isSafeInteger(student.id) &&
                    student.id > 0 &&
                    typeof student.name === "string" &&
                    student.name.trim() !== "" &&
                    typeof student.subject === "string" &&
                    student.subject.trim() !== "" &&
                    Number.isInteger(student.mark) &&
                    student.mark >= 0 &&
                    student.mark <= 100;
            });

            if (!validRecords) {
                throw new Error("Invalid student records.");
            }

            const ids = records.map(student => student.id);

            if (new Set(ids).size !== ids.length) {
                throw new Error("Duplicate student IDs found.");
            }

            if (!confirm("Import these records? Existing records will be replaced.")) {
                return;
            }

            students = records.map(student => ({
                id: student.id,
                name: student.name.trim(),
                subject: student.subject.trim(),
                mark: student.mark
            }));

            saveStudents();
            displayStudents();

            showMessage("JSON file imported successfully!");

        } catch (error) {

            showMessage("Import failed: " + error.message);

        } finally {

            event.target.value = "";
        }
    });


// ======================================
// 12. RESET SAMPLE DATA
// ======================================

document.getElementById("resetBtn")
    .addEventListener("click", function() {

        if (!confirm("Reset all records to sample data?")) {
            return;
        }

        students = sampleStudents.map(student => ({
            ...student
        }));

        editingId = null;

        document.getElementById("studentForm").reset();

        document.querySelector(
            "#studentForm button"
        ).textContent = "Add Student";

        saveStudents();
        displayStudents();

        showMessage("Sample data restored!");
    });


// ======================================
// 13. MESSAGE FUNCTION
// ======================================

function showMessage(message) {

    document.getElementById("message").textContent = message;
}


// ======================================
// 14. INITIAL DISPLAY
// ======================================

displayStudents();
