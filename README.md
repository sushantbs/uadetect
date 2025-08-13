# User Agent Detection Server

A simple Node.js server built with Express that detects and logs the user agent of incoming HTTP requests to the console.

## Features

- 🔍 Detects and logs user agent strings from all incoming requests
- 📊 Logs additional request metadata (timestamp, method, URL, IP)
- 🚀 Simple Express.js server with multiple endpoints
- 💚 Health check endpoint
- 🔄 Graceful shutdown handling

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the server:**

   ```bash
   npm start
   ```

   The server will start on port 3000 by default, or use the PORT environment variable if set.

## Usage

Once the server is running, it will log the user agent for every incoming request to the console.

### Available Endpoints

- **GET /** - Root endpoint that returns user agent info as JSON
- **GET /health** - Health check endpoint
- **ANY /\*** - Catch-all endpoint that returns request details

### Example Console Output

```
🚀 User Agent Detection Server running on port 3000
📡 Access it at: http://localhost:3000
👀 User agents will be logged to console for all requests

[2024-01-15T10:30:45.123Z] GET /
IP: ::1
User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36
---
```

### Testing

You can test the server by:

1. **Opening in browser:** Visit `http://localhost:3000`
2. **Using curl:**
   ```bash
   curl http://localhost:3000
   ```
3. **Using different user agents:**
   ```bash
   curl -H "User-Agent: MyCustomUserAgent/1.0" http://localhost:3000
   ```

## Environment Variables

- `PORT` - Server port (default: 3000)

## Stopping the Server

Press `Ctrl+C` to gracefully shut down the server.
