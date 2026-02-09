import http from 'http';

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('exit', (code) => {
  console.log(`Process exiting with code: ${code}`);
});

console.log('Starting server...');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World\n');
});

const PORT = 5001;

try {
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`Test Server running on port ${PORT}`);
  });
} catch (err) {
  console.error('Error starting server:', err);
}
