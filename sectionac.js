const http = require("node:http");
const fs = require("fs");

const timeStamp = new Date().toLocaleString();
console.log(timeStamp);
const hostname = "127.0.0.1";
const port = 7000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    const timeStamp = new Date().toLocaleString();
    res.setHeader("Content-Type", "text/plain");
    res.end(`Hello, World\nServer time: ${timeStamp}\n`);
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});

server.on("error", err => {
    if (err.code === "EADDRINUSE") {
        console.log("Port 3000 is already in use. Close the other server first.");
        process.exit(1);
    }
});