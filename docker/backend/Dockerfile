ARG NODE_VERSION=22.13.1

###############################
# Build stage
FROM node:${NODE_VERSION} AS builder
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript (outputs to ./dist)
RUN npm run build

###############################
# Production stage
FROM node:${NODE_VERSION} AS final
WORKDIR /app

# Copy built application from builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
COPY --from=builder /app/package-lock.json ./
COPY --from=builder /app/scripts ./scripts
COPY --from=builder /app/doc ./doc
COPY --from=builder /app/src ./src
COPY --from=builder /app/tsconfig.json ./

# Create necessary directories 
RUN mkdir -p /app/data /app/logs

# Set environment variables
ENV NODE_ENV=production

# Expose the port the app runs on
EXPOSE 5000

# First run create-root, then start the server
CMD ["sh", "-c", "npm run create-root && npm start"]
