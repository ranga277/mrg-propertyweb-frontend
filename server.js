const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 80;

const API_BASE_URL = process.env.VUE_APP_BASE_URL;

if (!API_BASE_URL) {
    console.error('VUE_APP_BASE_URL is not defined in the .env file');
    process.exit(1);
}

// Serve Vue.js build
app.use(express.static(path.join(__dirname, 'dist')));

// Proxy all /api requests to the backend
app.use(
    '/api', 
    createProxyMiddleware({
        target: API_BASE_URL,  
        changeOrigin: true,
        pathRewrite: { '^/api': '' },  // Remove the /api prefix when forwarding
    })
);

app.listen(PORT, () => {
    console.log(`Vue.js app is running on http://localhost:${PORT}`);
    console.log(`Proxying all requests to ${API_BASE_URL}`);
});

