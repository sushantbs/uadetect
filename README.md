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

## Deployment

### Deploy to Vercel

This project is configured for easy deployment to Vercel using serverless functions.

#### Prerequisites

1. Install Vercel CLI:

   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

#### Deploy

1. **Deploy to production:**

   ```bash
   npm run deploy
   ```

   Or use Vercel CLI directly:

   ```bash
   vercel --prod
   ```

2. **Test locally with Vercel:**
   ```bash
   npm run vercel-dev
   ```

#### Vercel Configuration

The project includes:

- `vercel.json` - Vercel configuration for routing and serverless functions
- `api/` directory - Contains serverless functions for each endpoint:
  - `api/index.js` - Root endpoint (/)
  - `api/health.js` - Health check (/health)
  - `api/catch-all.js` - Catch-all for other routes

#### Live Endpoints

Once deployed, your endpoints will be available at:

- `https://your-project.vercel.app/` - Root endpoint
- `https://your-project.vercel.app/health` - Health check
- `https://your-project.vercel.app/any-path` - Catch-all endpoint

All endpoints will log user agent information to the Vercel function logs, which you can view in the Vercel dashboard.

### Build Scripts

- `npm run build` - Build production bundle with webpack
- `npm run build:dev` - Build development bundle
- `npm run clean` - Clean dist directory
