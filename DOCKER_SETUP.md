# 🐳 Docker Setup Guide - Portfolio

## Quick Start (Using Docker Compose)

The easiest way to run your portfolio in Docker:

```bash
cd /Users/jaswanththathireddy/Desktop/me/portfolio

# Build and start the container
docker-compose up --build

# Your portfolio will be available at: http://localhost:3000
```

## Manual Docker Commands

### Build the Docker image:
```bash
docker build -t portfolio-app:latest .
```

### Run the container:
```bash
docker run -p 3000:3000 --name portfolio-app portfolio-app:latest
```

### Check container status:
```bash
docker ps
```

### View container logs:
```bash
docker logs portfolio-app
```

### Stop the container:
```bash
docker stop portfolio-app
```

### Remove the container:
```bash
docker rm portfolio-app
```

## Docker Image Details

- **Base Image**: `node:18-alpine` (lightweight, ~160MB)
- **Multi-stage Build**: Reduces final image size to ~250MB
- **Non-root User**: Runs as `nextjs` user for security
- **Health Check**: Automatically monitors container health
- **Signal Handling**: Uses dumb-init for proper signal handling

## Files Created

1. **Dockerfile** - Multi-stage build configuration
2. **.dockerignore** - Excludes unnecessary files from image
3. **docker-compose.yml** - Easy container orchestration

## Production Deployment

On your production server:

```bash
# Pull and run
docker pull jaswanththathireddy/portfolio-app:latest
docker run -d -p 3000:3000 jaswanththathireddy/portfolio-app:latest
```

## Environment Variables (Optional)

You can customize the container:

```bash
docker-compose up --build -e NODE_ENV=production
```

## Troubleshooting

**Port 3000 already in use:**
```bash
docker run -p 8080:3000 portfolio-app:latest
# Then access at http://localhost:8080
```

**Check image size:**
```bash
docker images | grep portfolio
```

**Inspect container:**
```bash
docker exec portfolio-app ps aux
```
