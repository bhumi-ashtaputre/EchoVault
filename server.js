const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Helper to read DB
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading db.json:", err);
        return { echoes: [] };
    }
};

// Helper to write DB
const writeDB = (data) => {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    } catch (err) {
        console.error("Error writing to db.json:", err);
    }
};

// API: Fetch all echoes
app.get('/api/echoes', (req, res) => {
    const db = readDB();
    res.json(db.echoes);
});

// API: Save new echo
app.post('/api/echoes', (req, res) => {
    const { content, mood, timestamp } = req.body;
    if (!content) {
        return res.status(400).json({ error: 'Content is required' });
    }

    const db = readDB();
    const newEcho = {
        id: Date.now().toString(),
        content,
        mood: mood || 'Neutral',
        timestamp: timestamp || new Date().toISOString()
    };

    db.echoes.unshift(newEcho); // Newest first
    writeDB(db);

    res.status(201).json(newEcho);
});

app.listen(PORT, () => {
    console.log(`EchoVault Server running at http://localhost:${PORT}`);
});
