// server.js (Backend - Node.js with Express)

// To run: Install Node.js, then npm init -y, npm install express, node server.js
// Serves at http://localhost:3000

const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Static files (for images, etc., place in a 'public' folder)
app.use(express.static('public')); // Create a 'public' folder for images, e.g., public/images/logo.png

// Sample menu data (in real app, use a database)
const menu = [
    { id: 1, name: 'Margherita Pizza', description: 'Classic pizza with tomato, mozzarella, and basil.', price: 12.99, image: 'https://via.placeholder.com/300x200?text=Pizza' }, // Replace image with /images/pizza.jpg
    { id: 2, name: 'Cheeseburger', description: 'Juicy beef patty with cheese, lettuce, and tomato.', price: 9.99, image: 'https://via.placeholder.com/300x200?text=Burger' },
    { id: 3, name: 'Spaghetti Carbonara', description: 'Creamy pasta with pancetta and parmesan.', price: 11.99, image: 'https://via.placeholder.com/300x200?text=Pasta' },
    // Add more items
];

// Get full menu
app.get('/menu', (req, res) => {
    res.json(menu);
});

// Get single menu item
app.get('/menu/:id', (req, res) => {
    const item = menu.find(i => i.id === parseInt(req.params.id));
    if (item) {
        res.json(item);
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
});

// Search menu
app.get('/search', (req, res) => {
    const query = req.query.query.toLowerCase();
    const filtered = menu.filter(item => item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query));
    res.json(filtered);
});

// Order (simulated)
app.post('/order', (req, res) => {
    const { itemId } = req.body;
    const item = menu.find(i => i.id === itemId);
    if (item) {
        // In real app, process order, e.g., save to DB, payment, etc.
        res.json({ message: `Order placed for ${item.name}!` });
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});