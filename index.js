//importing express app here

// const express = require('express');

import express from 'express';
// import { userLogin, userSignup } from './controller.js';
import router from './route.js';

const app = express()

const PORT = 3000

//define a simple route
app.get('/', (req,res)=> {
     res.send('Hello, Peoples')
})

// //creating another route (ABOUT)
// app.get('/about', (req,res)=> {
//      res.send("This is about Route")
// })

// //creating another route(CONTACT)
// app.get('/contact', (req,res)=> {
//      res.send("This is contact Route")
// })


// ------------DYNAMIC ROUTING----------
// app.get('/user/:username', (req,res)=> {
//        const username = req.params.username;
//        res.send(`Welcome ${username}`)
// })




//----------QUERY STRING ------
// /search?keyword=express
// app.get('/search',(req,res)=> {
//      const keyword = req.query.keyword;
//      res.send(`Searching for keyword: ${keyword}`)
// })


//----------ROUTER PATH------------
// app.get('/user/login', userLogin)
// app.get('/user/signup', userSignup)


app.use('/user',router)


app.listen(PORT,()=> {
    console.log(`server is running on http://localhost:${PORT}`);
    
})