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

const express = require('express');
const app = express();
const port = 8080;

// Respond to GET requests to the root route
app.get('/',(req,res) => {
    res.send("GET request to the homepage");
});


// Respond to POST request to the root route
app.post('/',(req,res) => {
    res.send("POST request to the homepage");
});


// Respond to GET request to the /about route
app.get('/about',(req,res) => {
    res.send("GET request to the about page");
});


// Catch all other routes
app.use((req,res) => {
    res.status(404).send('404 - Page Not Found');
});


// Start the server
app.listen(port,() => {
    console.log(`Server is running on http://localhost:${port}`);
});