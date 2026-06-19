const express = require("express");
const app = express();
const port = 5000;

// In-memory database (array)
let students = [
  { id: 1, name: "Payal" },
  { id: 2, name: "Amit" },
];

// Middleware to parse JSON body
app.use(express.json());

// ✅ Route: GET all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// ✅ Route: POST - add new student
app.post("/students", (req, res) => {
  const { name } = req.body;
  const { age } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    age
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// ✅ Route: PUT - update student
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;

  const student = students.find((s) => s.id == id);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  student.name = name;
  student.age = age;
  res.json(student);
});

// ✅ Route: DELETE - remove student
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;

  const index = students.findIndex((s) => s.id == id);

  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  students.splice(index, 1);
  res.json({ message: "Student deleted successfully" });
});

// Start the server
app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});