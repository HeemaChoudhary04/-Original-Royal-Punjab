const express = require('express');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

// Automatic API proxy connection to prevent CORS problems
// Reroutes all /api requests to backend on port 5000
app.use('/api', createProxyMiddleware({
    target: 'http://localhost:5000',
    changeOrigin: true,
    pathRewrite: { '^/': '/api/' },
    ws: true, // proxy websockets if needed
    logLevel: 'debug' // log proxied requests for testing and visibility
}));

// Serve static frontend files from 'frontend' directory
app.use(express.static(path.join(__dirname, 'frontend')));

// Serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'frontend/uploads')));

// Fallback to index.html for single-page style navigation if needed
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`👑 Royal Punjab Frontend running on http://localhost:${PORT}`);
    console.log(`🔌 Proxied all API calls from /api to http://localhost:5000`);
    console.log(`==================================================`);
});
