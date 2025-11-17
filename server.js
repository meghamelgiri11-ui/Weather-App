const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

const dbPath = path.join(__dirname, 'db.json');

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

// Endpoint to get users
app.get('/users', (req, res) => {
    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err && err.code !== 'ENOENT') {
            return res.status(500).send('Error reading database.');
        }
        let users = [];
        if (data) {
            try {
                users = JSON.parse(data);
            } catch (e) {
                // If db.json is corrupted, return an empty array
            }
        }
        res.json(users);
    });
});

// Handle sign-up requests
app.post('/signup', (req, res) => {
    const { firstname, lastname } = req.body;

    if (!firstname || !lastname) {
        return res.status(400).send('Firstname and lastname are required.');
    }

    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err && err.code !== 'ENOENT') {
            return res.status(500).send('Error reading database.');
        }

        let users = [];
        if (data) {
            try {
                users = JSON.parse(data);
            } catch (e) {
                // If db.json is corrupted, start with an empty array
            }
        }
        
        users.push({ firstname, lastname });

        fs.writeFile(dbPath, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.status(500).send('Error saving to database.');
            }
            res.status(200).send('Sign up successful.');
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
