const express = require('express');
const path = require('path');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Import Routes
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

// Use Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
