const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// In-memory storage for sharing sessions
const sharingSessions = new Map();

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'server.html'));
});

// API Routes

// Create a new sharing session
app.post('/api/share/create', (req, res) => {
    const shareId = Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9);
    
    sharingSessions.set(shareId, {
        created: new Date().toISOString(),
        location: null,
        expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours expiry
    });
    
    res.json({ 
        shareId: shareId,
        shareUrl: `${BASE_URL}/?share=${shareId}`
    });
});

// Share location data
app.post('/api/share/:shareId/location', (req, res) => {
    const { shareId } = req.params;
    const locationData = req.body;
    
    if (!sharingSessions.has(shareId)) {
        return res.status(404).json({ error: 'Share session not found' });
    }
    
    const session = sharingSessions.get(shareId);
    
    // Check if expired
    if (session.expiresAt < Date.now()) {
        sharingSessions.delete(shareId);
        return res.status(410).json({ error: 'Share session expired' });
    }
    
    session.location = {
        ...locationData,
        timestamp: new Date().toISOString()
    };
    
    res.json({ success: true });
});

// Get location data from a share session
app.get('/api/share/:shareId/location', (req, res) => {
    const { shareId } = req.params;
    
    if (!sharingSessions.has(shareId)) {
        return res.status(404).json({ error: 'Share session not found' });
    }
    
    const session = sharingSessions.get(shareId);
    
    // Check if expired
    if (session.expiresAt < Date.now()) {
        sharingSessions.delete(shareId);
        return res.status(410).json({ error: 'Share session expired' });
    }
    
    if (!session.location) {
        return res.status(204).send();
    }
    
    res.json(session.location);
});

// Clean up expired sessions periodically
setInterval(() => {
    const now = Date.now();
    for (const [shareId, session] of sharingSessions.entries()) {
        if (session.expiresAt < now) {
            sharingSessions.delete(shareId);
        }
    }
}, 60000); // Check every minute

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

app.listen(PORT, () => {
    console.log(`Location Sharer server running on http://localhost:${PORT}`);
    console.log(`Share URL base: ${BASE_URL}`);
    console.log(`Tip: Set BASE_URL environment variable for correct URLs in production`);
});
