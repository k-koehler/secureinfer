const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const WEB_ROOT = path.join(PROJECT_ROOT, 'src', 'web');
const API_SCRIPT = path.join(PROJECT_ROOT, 'src', 'api', 'server.py');

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// Start Python API server
console.log('Starting Python API server...');
const python = spawn('python3', [API_SCRIPT], { stdio: 'inherit' });

python.on('error', (err) => {
  console.error('Failed to start Python API server:', err.message);
});

const server = http.createServer((req, res) => {
  // Proxy API requests to Python server
  if (req.url.startsWith('/api/')) {
    const proxyPath = req.url.replace('/api/', '/');
    const options = {
      hostname: 'localhost',
      port: 8787,
      path: proxyPath,
      method: req.method,
      headers: {
        'Content-Length': req.headers['content-length'] || 0,
        'Content-Type': req.headers['content-type'] || 'application/json',
      },
    };

    const proxyReq = http.request(options, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, {
        'Content-Type': proxyRes.headers['content-type'],
        'Access-Control-Allow-Origin': '*',
      });
      proxyRes.pipe(res);
    });

    proxyReq.on('error', () => {
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'error', message: 'API server unavailable' }));
    });

    req.pipe(proxyReq);
    return;
  }

  // Serve static files
  let filePath = path.join(WEB_ROOT, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath);
  const mime = MIME[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Try index.html for directory requests
      if (err.code === 'EISDIR') {
        filePath = path.join(filePath, 'index.html');
        fs.readFile(filePath, (err2, data2) => {
          if (err2) {
            res.writeHead(404);
            res.end('Not found');
            return;
          }
          res.writeHead(200, {
            'Content-Type': 'text/html',
            'Cache-Control': 'no-cache, no-store, must-revalidate',
          });
          res.end(data2);
        });
        return;
      }
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    });
    res.end(data);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Dev server running on http://localhost:${PORT}`);
  console.log(`Serving files from ${WEB_ROOT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  python.kill();
  server.close();
  process.exit(0);
});
