const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hello World from Railway! ' + new Date().toISOString());
});

server.listen(PORT, () => {
  console.log(`Hello world server listening on port ${PORT}`);
});
