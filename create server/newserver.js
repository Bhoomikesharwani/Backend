const http = require('http');

const server = http.createServer((req, resp) => {
    resp.end("hello");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
