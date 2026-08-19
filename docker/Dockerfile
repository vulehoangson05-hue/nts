FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY backend/package*.json ./

# Install dependencies
RUN npm install --production

# Copy backend source
COPY backend/src ./src
COPY backend/.env.example ./.env.example

# Create data directory
RUN mkdir -p data

# Expose port
EXPOSE 5000

# Start server
CMD ["node", "src/server.js"]
