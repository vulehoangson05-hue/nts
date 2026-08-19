const express = require("express");
const http = require("http");
const cors = require("cors");
const config = require("./config");
const { initSocket } = require("./socket");
const notificationRoutes = require("./routes/notification.routes");
const statsRoutes = require("./routes/stats.routes");
const settingsRoutes = require("./routes/settings.routes");

// Initialize database
require("./config/database");

// Initialize worker
require("./services/worker.service");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/notifications", notificationRoutes);
app.use("/api", statsRoutes);
app.use("/api/settings", settingsRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: err.message });
});

// Initialize Socket.IO
initSocket(server);

// Start server
server.listen(config.port, () => {
  console.log(`🚀 Backend server running on port ${config.port}`);
  console.log(`📡 Socket.IO ready for realtime updates`);
});
