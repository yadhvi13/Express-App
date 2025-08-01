```javascript    ##for initialzing the express app, 

step-1: import express app in index.js (main file);
const express = require('express');

step-2: we have to create one app instance using express
const app = express()

step-3: define the PORT number where the backend will run
const PORT = 3000

step-4: simply create the route, using app instance and get method and (/) route path and there will be always two parameters (request and response) and send the data from backend using send() method,
--> request is sending from client side.
--> response is sending from backend side in the res of request.

app.get('/', (req,res)=> {
     res.send('Hello express')
})

step-5: we have to initialize this express app, we use app.listen(), where there will be two para, port number and call back function,
when the server will run , this callback function is run, and in console it will give us the path where the server is running through PORT number.

step-6: Start the server on the local host.
- node filename.js



## We don't need to start the server Manually, To Reflect the changes in the server on save, we need to install package nodemon as dev depenedencies---
-->  npm i nodemon --save-dev

## There are 2 ways for creating express app as in mentioned in package.json ("type"), it can be common.js or module.
--> In Modern Devlopement we use module and thus we need to use the import statements.
--> In common.js, we need the require for importing express app.

```

```javacsript  ##Routing in ExpressJS 
--> first we need to select the app instance.METHOD, this method is http method, and then pass two parameters there PATH and HANDLER,

-->> METHOD - HTTP method( GET, POST, PUT, DELETE)
-->> PATH - URL route (eg, /)
-->> HANDLER - function that runs when the route is accessed.

##How we can create DYNAMIC ROUTE using express js
for example if there are multiple user , so there will be diffrent URLs for diffrent user, hence has Dynamic routes.
Define it using parameter.

app.get('/user/:username', (req,res)=> {
       const username = req.params.username;
       res.send(`Welcome ${username}`)
})

##Query Strings-->
used to pass optional data in the URL,where we have key and values and if the values is changing the URL is also changing.. according to the key and values in QUERY strings.
it also handled dynamically.

app.get('/search',(req,res)=> {
     const keyword = req.query.keyword;
     res.send(`Searching for keyword: ${keyword}`)
})```