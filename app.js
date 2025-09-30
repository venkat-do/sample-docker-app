const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'sample-docker-app',
    version: '1.0.0',
    runtime: {
      platform: process.platform,
      nodeVersion: process.version,
      memory: process.memoryUsage(),
      uptime: process.uptime()
    }
  });
});

// Main endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Sample Docker App! 🐳',
    service: 'sample-docker-app',
    environment: process.env.NODE_ENV || 'development',
    runtime: {
      platform: process.platform,
      nodeVersion: process.version,
      architecture: process.arch,
      containerized: true
    },
    timestamp: new Date().toISOString()
  });
});

// Metrics endpoint
app.get('/metrics', (req, res) => {
  const memUsage = process.memoryUsage();
  res.json({
    memory: {
      rss_mb: Math.round(memUsage.rss / 1024 / 1024 * 100) / 100,
      heapTotal_mb: Math.round(memUsage.heapTotal / 1024 / 1024 * 100) / 100,
      heapUsed_mb: Math.round(memUsage.heapUsed / 1024 / 1024 * 100) / 100,
      external_mb: Math.round(memUsage.external / 1024 / 1024 * 100) / 100
    },
    runtime: {
      uptime_seconds: Math.round(process.uptime()),
      platform: process.platform,
      nodeVersion: process.version,
      pid: process.pid
    },
    timestamp: new Date().toISOString()
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`🐳 Sample Docker App listening on port ${port}`);
  console.log(`📊 Health check: http://localhost:${port}/health`);
  console.log(`📈 Metrics: http://localhost:${port}/metrics`);
});
