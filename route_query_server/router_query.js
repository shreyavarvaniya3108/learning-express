const express = require("express");
const app = express();
const port = 4000;

app.use(express.json()); // Add this for future POST requests

const students = [
  { id: 1, name: "Payal", city: "delhi" },
  { id: 2, name: "Amit", city: "mumbai" },
  { id: 3, name: "Ravi", city: "delhi" },
];

app.use((req, res, next) => {
  console.log(`${req.method} request on ${req.url}`);
  next();
});

app.get("/students", (req, res) => {
  const city = req.query.city;

  if (city) {
    const filtered = students.filter((s) => s.city === city.toLowerCase());
    res.json(filtered);
  } else {
    res.json(students);
  }
});

app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  
  // Validate ID
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID - must be a number" });
  }
  
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});