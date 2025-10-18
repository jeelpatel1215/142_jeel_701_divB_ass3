const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5100; 

// Middleware Setup
app.use(cors()); 
app.use(express.json()); 


// ROUTE 1: GET /users (Read/Fetch all users)
app.get('/users', (req, res) => {
    console.log('GET /users request received.');
    res.json(users);
});

// ROUTE 2: POST /users (Create a new user)
app.post('/users', (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }
    
    const newUser = {
        id: nextId++,
        name: name
    };
    
    users.push(newUser);
    console.log('POST /users: New user added -', newUser);
    res.status(201).json(newUser); // 201 Created
});

// ROUTE 3: DELETE /users/:id (Delete a user)
app.delete('/users/:id', (req, res) => {
    const idToDelete = parseInt(req.params.id);
    const initialLength = users.length;
    
    users = users.filter(user => user.id !== idToDelete);
    
    if (users.length < initialLength) {
        console.log(`DELETE /users/${idToDelete}: User deleted.`);
        return res.status(204).send(); // 204 No Content
    } else {
        console.log(`DELETE /users/${idToDelete}: User not found.`);
        return res.status(404).json({ error: 'User not found' });
    }
});

// ROUTE 4: PUT /users/:id (Update a user)
app.put('/users/:id', (req, res) => {
    const idToUpdate = parseInt(req.params.id);
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }

    const userIndex = users.findIndex(user => user.id === idToUpdate);

    if (userIndex !== -1) {
        users[userIndex].name = name;
        console.log(`PUT /users/${idToUpdate}: User updated to -`, users[userIndex]);
        return res.json(users[userIndex]);
    } else {
        console.log(`PUT /users/${idToUpdate}: User not found.`);
        return res.status(404).json({ error: 'User not found' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`✅ Backend Server is running on http://localhost:${PORT}`);
});