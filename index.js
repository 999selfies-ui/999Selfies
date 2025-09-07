const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

// Serve static files from the project directory
app.use(express.static(__dirname));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route for the gallery page
app.get('/gallery', (req, res) => {
    res.sendFile(path.join(__dirname, 'gallery.html'));
});

// API route to serve selfie data (for future use)
app.get('/api/selfies', (req, res) => {
    // This can be expanded to serve JSON data from selfies.json
    res.json({
        message: 'Selfies API endpoint',
        total: 999,
        status: 'ready'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 999SELFIES Server running at:`);
    console.log(`   http://localhost:${PORT}`);
    console.log(`   http://127.0.0.1:${PORT}`);
    console.log(`\n📁 Serving files from: ${__dirname}`);
    console.log(`\n🌍 Available routes:`);
    console.log(`   / - Main globe page`);
    console.log(`   /gallery - Gallery page`);
    console.log(`   /api/selfies - API endpoint`);
    console.log(`\n✨ Open your browser and navigate to the URLs above!`);
});

// Handle server errors
app.on('error', (err) => {
    console.error('❌ Server error:', err);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    process.exit(0);
});
