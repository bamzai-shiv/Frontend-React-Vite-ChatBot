# Use official Node.js v22.14.0 image
FROM node:22.14.0

# Set working directory
WORKDIR /app

# Copy package.json and lock file
COPY package.json bun.lock ./

# Install dependencies (assuming you're using bun, otherwise switch to npm or yarn)
RUN npm install -g bun && bun install

# Copy rest of the project files
COPY . .

# Build the Vite app
RUN bun run build

# Install a basic web server to serve the static files (use `serve`)
RUN bun add serve

# Expose port (default Vite port)
EXPOSE 4173

# Serve the build folder
CMD ["bun", "serve", "--single", "--listen", "4173", "dist"]
