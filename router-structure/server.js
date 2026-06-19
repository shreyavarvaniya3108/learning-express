const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const userroutes = require('../router-structure/routes/userroutes');
const productroutes = require('../router-structure/routes/productroutes');

app.use('/api/users', userroutes);
app.use('/api/products', productroutes);

app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000");
}
)