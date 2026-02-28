const https = require('https');
const http = require('http');
const { execSync } = require('child_process');

// Generate self-signed certificates
try {
  execSync('openssl req -x509 -newkey rsa:2048 -keyout /tmp/key.pem -out /tmp/cert.pem -days 1 -nodes -subj "/CN=localhost" 2>/dev/null');
} catch (e) {
  // Certificates might already exist
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    status: "OK",
    manifest: {
      id: "obsidian-local-rest-api",
      name: "Local REST API",
      version: "3.2.0"
    },
    service: "Obsidian Local REST API",
    authenticated: false
  }));
});

server.listen(9999, '127.0.0.1', () => {
  console.log('Mock Obsidian API server running on http://127.0.0.1:9999');
});
