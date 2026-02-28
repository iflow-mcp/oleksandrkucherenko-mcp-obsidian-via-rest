const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('/tmp/key.pem'),
  cert: fs.readFileSync('/tmp/cert.pem')
};

// Generate self-signed certificates
const { execSync } = require('child_process');
try {
  execSync('openssl req -x509 -newkey rsa:4096 -keyout /tmp/key.pem -out /tmp/cert.pem -days 1 -nodes -subj "/CN=localhost"');
} catch (e) {
  // Certificates might already exist
}

const server = https.createServer(options, (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    status: "OK",
    manifest: {
      id: "obsidian-local-rest-api",
      name: "Local REST API",
      version: "3.2.0"
    }
  }));
});

server.listen(9999, '127.0.0.1', () => {
  console.log('Mock Obsidian API server running on https://127.0.0.1:9999');
});
