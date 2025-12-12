const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors()); // Allow React to talk to this server
app.use(express.json()); // Allow sending JSON data

// 1. READ (Get all users)
app.get('/api/users', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM users');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. CREATE (Add a user)
app.post('/api/users', async (req, res) => {
    const { name, role } = req.body;
    try {
        const [result] = await db.query('INSERT INTO users (name, role) VALUES (?, ?)', [name, role]);
        res.json({ id: result.insertId, name, role });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. UPDATE (Edit a user)
app.put('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    const { name, role } = req.body;
    try {
        await db.query('UPDATE users SET name = ?, role = ? WHERE id = ?', [name, role, id]);
        res.json({ message: "User updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. DELETE (Remove a user)
app.delete('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM users WHERE id = ?', [id]);
        res.json({ message: "User deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => {
    console.log("Server running offline at http://localhost:5000");
});

app.get('/api/roles', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM roles');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

