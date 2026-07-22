# Multi-stage Dockerfile for Smart Gas Leak Detection System
FROM node:20-alpine AS builder

WORKDIR /app

# Copy root and server dependencies
COPY package*.json ./
COPY server/package*.json ./server/
COPY client/package*.json ./client/

# Install dependencies
RUN npm install
RUN cd server && npm install
RUN cd client && npm install

# Copy source files
COPY . .

# Build React client bundle
RUN cd client && npm run build

EXPOSE 5000

ENV PORT=5000
ENV NODE_ENV=production

CMD ["npm", "start"]
