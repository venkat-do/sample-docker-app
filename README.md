# Sample Docker App

A simple Node.js application containerized with Docker for benchmarking and testing purposes.

## Features

- **Containerized Node.js app** using Express framework
- **Multi-stage optimized Dockerfile** with Alpine Linux base
- **Health check endpoint** for container monitoring
- **Runtime metrics endpoint** with memory and performance data
- **Security best practices** with non-root user
- **Production-ready** configuration

## Endpoints

- `GET /` - Main endpoint with service information
- `GET /health` - Health check endpoint for monitoring
- `GET /metrics` - Runtime metrics (memory usage, uptime, etc.)

## Local Development

### With Node.js
```bash
npm install
npm start
```

### With Docker
```bash
# Build the image
docker build -t sample-docker-app .

# Run the container
docker run -p 8080:8080 sample-docker-app

# Run with environment variables
docker run -p 8080:8080 -e NODE_ENV=production sample-docker-app
```

## Environment Variables

- `PORT` - Server port (default: 8080)
- `NODE_ENV` - Environment (development/production)

## Docker Features

- **Base Image**: Node.js 18 Alpine (lightweight)
- **Security**: Runs as non-root user
- **Health Check**: Built-in container health monitoring
- **Optimized Build**: Uses npm ci for faster, reliable installs
- **Multi-layer Caching**: Optimized for Docker layer caching

## Deployment

This app is designed to work with:
- DigitalOcean App Platform
- Kubernetes
- Docker Swarm
- Any container orchestration platform

The app automatically detects the PORT environment variable and binds to all interfaces (0.0.0.0) for container compatibility.
