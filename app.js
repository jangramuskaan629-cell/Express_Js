// const express = require('express');
// const app = express();
// const port = 8080;

// // Define a route for GET  requests to the root URL
// app.get('/', (req,res) => {
//     res.send("Hello World from Express.js");
// });

// // Start the server
// app.listen(port, () => {
//     console.log(`Example app listening at http://localhost:${port}`);
// });




// BASIC ROUTING - how an application responds to a client request to a particular endpoint with a specific HTTP request method.

// const express = require('express');
// const app = express();
// const port = 8080;

// Respond to GET requests to the root route
// app.get('/',(req,res) => {
//     res.send("GET request to the homepage");
// });


// Respond to POST request to the root route
// app.post('/',(req,res) => {
//     res.send("POST request to the homepage");
// });


// Respond to GET request to the /about route
// app.get('/about',(req,res) => {
//     res.send("GET request to the about page");
// });


// Catch all other routes
// app.use((req,res) => {
//     res.status(404).send('404 - Page Not Found');
// });


// Start the server
// app.listen(port,() => {
//     console.log(`Server is running on http://localhost:${port}`);
// });




// ROUTE PARAMETERS - captures values at specific positions in the URL and makes them available to the request handler.

// const express = require('express');
// const app = express();
// const port = 8080;

// Route with parameters
// app.get('/users/:userId/books/:booksId',(req,res) => {
//     res.send(`User ID: ${req.params.userId}, Book ID: ${req.params.bookId}`);                              
// });

// app.listen(port, () => {
//     console.log(`Example app listening at http://localhost:${port}`);
// });




// QUERY PARAMETERS - key value pairs that are appended to the end of a URL after a question mark (?). 

// const express = require('express');
// const app = express();
// const port = 8080;

// Route Handling Query Parameters
// app.get('/search', (req,res) => {

    //Access query parameters using req.query
//     const { q , category } = req.query;
//     res.send(`Search Query: ${q}, Category: ${category || 'none'}`);
// });

// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });




// MIDDLEWARE IN EXPRESS - backbone of express applications (execute any code, modify requests and responses, end request-response cycle, call next middleware in the stack)

// const express = require('express');
// const app = express();
// const port = 8080;

// Middleware to parse JSON body requests
// app.use(express.json());

// Middleware to parse URl-encoded request bodies
// app.use(express.urlencoded({ extended: true }));

// Middleware to serve static files from a directory
// app.use(express.static('public'));

// POST route that uses JSON middleware
// app.post('/app/users', (req,res) => {
    // req.body contains the parsed JSON data
//     console.log(req.body);
//     res.status(201).json({ message: 'User created ', user: req.body});
// });

// app.listen(port, () => {
//     console.log(`Example app listening at http://localhost:${port}`)
// });




// ERROR HANDLING IN EXPRESS - done through special middleware functions that have four arguments: (err, req, res, next)

// const express = require('express');
// const app = express();
// const port = 8080;

// Route that may through an error
// app.get('/error', (req,res) => {
//     // Simulating an error
//     throw new Error('Something went wrong!');
// });

// Route that uses next(error) for asynchronous code
// app.get('/async-error',(req,res,next) => {
//     setTimeout(() => {
//         try {
//             const result = nonExistentFunction();     //This will throw an error
//             res.send(result);
//         }
//         catch(error){
//             next(error);    //Pass the error to express
//         }
//     }, 100);
// });

// Custom error handling middleware
// Must have four arguments to be recognized as an error handling middleware
// app.use((err,req,res,next) => {
//     console.error(err.stack);
//     res.status(500).send('Something broke!');
// });

// app.listen(port,() => {
//     console.log(`Example listening at http://localhost:${port}`);
// });




// SERVING STATIC FIILES

// const express = require('express');
// const path = require('path');
// const app = express();
// const port = 8080;

// Serve static files from 'public' directory
// app.use(express.static('public'));

// Specify a virtual path prefix for static files
// app.use('/static',express.static('public'));

// Using absolute path to serve path files
// app.use('./assets',express.static(path.join(__dirname,'public')));

// app.get('./', (req,res) => {
//     res.send(`
//         <h1>Welcome to the Static Files Example</h1>
//         <img src="/images/logo.png" alt="Logo">
//         <link rel = "stylesheet" href="/css/style.css">
//         <script src="/js/script.js"></script>
//         `);
// });

// app.listen(port,() => {
//     console.log(`Server is running on http://localhost:${port}`);   
// });





// ROUTING IN SPARATE FILES

// const express = require('express');
// const usersRouter = require('./routes/users');
// const productsRouter = require('./routes/products');

// const app = express();
// const port = 8080;

// // Use the routers
// app.use('/users', usersRouter);
// app.use('/products', productsRouter);

// app.get('/', (req, res) => {
//   res.send('Main application home page');
// });

// app.listen(port, () => {
//   console.log(`Example app listening at http://localhost:${port}`);
// });
