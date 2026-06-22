const express = require('express');
const notesRoutes = require('./routes/notesRoutes');
const app = express();

app.use(express.json());
app.use("/api/notes", notesRoutes);


app.listen(5000, () => {
    console.log("server running at http://localhost:5000");
})