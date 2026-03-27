import http from "http";

const PORT = 5000;

const server = http.createServer((req, res) => {
  console.log("Incoming request:", req.url);

  res.writeHead(200, { "Content-Type": "text/plain" });

  if (req.url === "/") {
    res.end("Home Page Working ✅");
  } else if (req.url === "/about") {
    res.end("About Page Working ✅");
  } else {
    res.writeHead(404);
    res.end("Not Found ❌");
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});