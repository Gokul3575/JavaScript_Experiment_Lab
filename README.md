# Student Record Explorer
### JavaScript Experiment Lab

## 1. Project Description

Student Record Explorer is a browser-based application developed using HTML, CSS and JavaScript.

This application allows users to manage student records by adding, searching, editing and deleting student details. It also calculates student statistics and supports importing and exporting records using JSON files.

The project demonstrates the practical implementation of JavaScript functions, arrays, strings, objects and file handling.

## 2. Objectives

- Create reusable JavaScript functions.
- Store and manipulate student records using arrays.
- Perform text searching using string methods.
- Represent student information using objects.
- Import and export student records using JSON.
- Calculate student statistics.
- Publish the application using GitHub Pages.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Structure of the website |
| CSS | Website styling and design |
| JavaScript | Application functionality |
| JSON | Data import and export |
| localStorage | Save student records in the browser |
| GitHub Pages | Website hosting |

## 4. Features

- **Add Student:** Add student name, subject and mark.
- **View Students:** Display all student records in a table.
- **Search Student:** Search records by name or subject.
- **Edit Student:** Modify existing student details.
- **Delete Student:** Remove student records.
- **Student Count:** Display the total number of students.
- **Average Mark:** Calculate the average of all student marks.
- **Highest Mark:** Find the highest mark.
- **Grade Calculation:** Automatically calculate grades.
- **Sort Records:** Sort students by name or mark.
- **JSON Export:** Download student records as a JSON file.
- **JSON Import:** Import previously exported student records.
- **Data Persistence:** Save records using browser localStorage.
- **Reset Sample Data:** Restore the original sample records.

## 5. Project Structure

```text
javascript-experiment-lab/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 6. JavaScript Concepts Implemented

### 6.1 Functions
Functions are used to perform reusable operations such as calculating grades, average marks and highest marks.

### 6.2 Arrays
Arrays store student records and support operations using methods such as push(), find(), filter(), map() and reduce().

### 6.3 Strings
String methods such as trim(), toLowerCase() and includes() are used for searching student names and subjects.

### 6.4 Objects
Student information is represented using JavaScript objects containing ID, name, subject and mark properties.

### 6.5 File Handling
The File API, JSON methods and Blob are used to import and export student records.

### 6.6 localStorage
Browser localStorage is used to preserve student records even after refreshing the webpage.

## 7. Requirements

- A modern web browser.
- A text editor such as Visual Studio Code.
- A GitHub account for online deployment.

No server, database, Node.js installation or external library is required.

## 8. How to Run Locally

1. Download or clone this repository.
2. Open the project folder.
3. Locate the index.html file.
4. Double-click index.html.
5. The application will open in your browser.

## 9. GitHub Pages Deployment

The application can be published using GitHub Pages.

1. Create a GitHub repository named `javascript-experiment-lab`.
2. Upload all project files to the repository root.
3. Open repository Settings.
4. Select Pages.
5. Under Build and Deployment, select Deploy from a branch.
6. Choose the main branch.
7. Select the /(root) folder.
8. Click Save.

### Live Website

 https://gokul3575.github.io/JavaScript_Experiment_Lab/

## 10. Data Storage

Student records are stored using browser localStorage.

The application uses JSON.stringify() to convert student records into text before saving and JSON.parse() to retrieve the records.

Each browser maintains its own stored records. Data is not shared between different users or devices.

## 11. Future Enhancements

- Subject-wise average calculation.
- CSV file export.
- Additional student performance reports.
- Database integration.
- User authentication.

## 12. Conclusion

The Student Record Explorer demonstrates the practical implementation of JavaScript functions, arrays, strings, objects and file handling through a simple student-record management application.

It provides hands-on experience in developing interactive browser-based applications and deploying them using GitHub Pages.

---

**Project:** Student Record Explorer  
**Experiment:** JavaScript Experiment Lab  
**Domain:** Web Development
