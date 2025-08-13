const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to log user agent for all requests
app.use((req, res, next) => {
  const userAgent = req.get("User-Agent") || "Unknown";
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip || req.connection.remoteAddress;

  console.log(`[${timestamp}] ${method} ${url}`);
  console.log(`IP: ${ip}`);
  console.log(`User-Agent: ${userAgent}`);
  console.log("---");

  next();
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "User Agent Detection Server",
    userAgent: req.get("User-Agent"),
    timestamp: new Date().toISOString(),
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Catch-all endpoint for testing different routes
app.all("*", (req, res) => {
  res.json({
    message: "Route accessed",
    method: req.method,
    path: req.path,
    userAgent: req.get("User-Agent"),
    headers: req.headers,
    timestamp: new Date().toISOString(),
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 User Agent Detection Server running on port ${PORT}`);
  console.log(`📡 Access it at: http://localhost:${PORT}`);
  console.log(`👀 User agents will be logged to console for all requests\n`);
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n🛑 Server shutting down gracefully...");
  process.exit(0);
});
