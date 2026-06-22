const express = require('express');
const app = express();
const port = 5000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});


app.get('/products', (req, res) => {

     const students = [
        {id:1 , name: 'shreya' , city: 'ujjain'},
        {id:2 , name: 'shri' , city: 'delhi'},
        {id:3 , name: 'shiv' , city: 'ujjain'},
    ]

    res.json(students);
});



app.get('/about', (req, res) => {
    res.send('this is about page');
})

app.listen(port, () => {
  console.log(`Server is running http://localhost:${port}`);
});
