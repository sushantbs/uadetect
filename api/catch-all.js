module.exports = (req, res) => {
  // Log user agent and request details
  const userAgent = req.headers["user-agent"] || "Unknown";
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip =
    req.headers["x-forwarded-for"] ||
    req.connection?.remoteAddress ||
    "Unknown";

  console.log(`[${timestamp}] ${method} ${url}`);
  console.log(`IP: ${ip}`);
  console.log(`User-Agent: ${userAgent}`);
  console.log("---");

  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  // Return catch-all response
  res.status(200).json({
    message: "Route accessed",
    method: method,
    path: req.url,
    userAgent: userAgent,
    headers: req.headers,
    timestamp: timestamp,
    ip: ip,
  });
};
