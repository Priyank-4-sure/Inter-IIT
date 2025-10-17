# Use official Node.js runtime as build stage
FROM node:18-alpine as build

# Set working directory in container
WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm install

# Copy all source files
COPY . .

# Build the React app for production
RUN npm run build

# Use nginx to serve the built app
FROM nginx:stable-alpine

# Copy build output to nginx html folder
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80 for access
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
