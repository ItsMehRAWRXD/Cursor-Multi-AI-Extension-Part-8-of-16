const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let RD_API_KEY = '';

// Real-Debrid API endpoints
const RD_BASE_URL = 'https://api.real-debrid.com/rest/1.0';

// Set API key
app.post('/api/set-key', (req, res) => {
    RD_API_KEY = req.body.apiKey;
    res.json({ success: true });
});

// Search torrents
app.get('/api/search/:query', (req, res) => {
    res.json({ 
        torrent_results: [
            {
                title: req.params.query + ' S01 1080p',
                size: 15000000000,
                seeders: 150,
                leechers: 25,
                download: 'magnet:?xt=urn:btih:abcd1234567890&dn=test'
            }
        ]
    });
});

// Add magnet to Real-Debrid
app.post('/api/add-magnet', async (req, res) => {
    try {
        const response = await axios.post(`${RD_BASE_URL}/torrents/addMagnet`, 
            `magnet=${encodeURIComponent(req.body.magnet)}`,
            {
                headers: {
                    'Authorization': `Bearer ${RD_API_KEY}`,
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to add magnet' });
    }
});

// Get torrent info
app.get('/api/torrent/:id', async (req, res) => {
    try {
        const response = await axios.get(`${RD_BASE_URL}/torrents/info/${req.params.id}`, {
            headers: { 'Authorization': `Bearer ${RD_API_KEY}` }
        });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get torrent info' });
    }
});

// Select files
app.post('/api/select-files', async (req, res) => {
    try {
        const response = await axios.post(`${RD_BASE_URL}/torrents/selectFiles/${req.body.id}`,
            `files=${req.body.files}`,
            {
                headers: {
                    'Authorization': `Bearer ${RD_API_KEY}`,
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to select files' });
    }
});

// Get download link
app.post('/api/unrestrict', async (req, res) => {
    try {
        const response = await axios.post(`${RD_BASE_URL}/unrestrict/link`,
            `link=${encodeURIComponent(req.body.link)}`,
            {
                headers: {
                    'Authorization': `Bearer ${RD_API_KEY}`,
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to unrestrict link' });
    }
});

app.listen(PORT, () => {
    console.log(`Real-Debrid Streamer running on http://localhost:${PORT}`);
});