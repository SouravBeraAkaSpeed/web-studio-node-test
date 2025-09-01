
const http = require('http');
const os = require('os');

const hostname = '0.0.0.0'; // bind to all interfaces
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Hello</title>
  </head>
  <body style="color: black; background: white; margin: 1rem; font-family: sans-serif;">
    Hello, World!
  </body>
</html>`);
});

server.listen(port, hostname, () => {
  console.log("server runnning !!");
});
