const express = require('express');

const port = 8000;

const path = require('path');

const app = express();

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/',(req , res) =>{
    res.render('index');
})

app.get('/button',(req , res) =>{
    res.render('button');
})

app.get('/dropdowns',(req , res) =>{
    res.render('dropdowns');
})

app.get('/typography',(req , res) =>{
    res.render('typography');
})

app.get('/font-awesome',(req , res) =>{
    res.render('font-awesome');
})

app.get('/basic_elements',(req , res) =>{
    res.render('basic_elements');
})

app.get('/chartjs',(req , res) =>{
    res.render('chartjs');
})

app.get('/basic-table',(req , res) =>{
    res.render('basic-table');
})

app.get('/blank-page',(req , res) =>{
    res.render('blank-page');
})

app.get('/error-404',(req , res) =>{
    res.render('error-404');
})

app.get('/error-500',(req , res) =>{
    res.render('error-500');
})

app.get('/login',(req , res) =>{
    res.render('login');
})

app.get('/register',(req , res) =>{
    res.render('register');
})

app.get('/documentation',(req , res) =>{
    res.render('documentation');
})

app.listen(port,(err) => {
    if(err){
        console.log("Error to Start Server......");        
    }
    else{
        console.log(`Server Start on ${port}......`);
    }
}) 