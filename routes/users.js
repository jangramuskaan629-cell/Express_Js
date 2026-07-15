const express = require('express');
const router = express.Router();

// Middleware specific to this router
router.use((req,res) => {
    console.log('Users Router Time:', Date.now());
    next();
})

// Define routes
router.get('/', (req,res) => {
    res.send('Users Home Page');
});

router.get('/:id', (req,res) => {
    res.send(`User profile for ID: ${req.params.id}`);
}); 

module.exports = router();