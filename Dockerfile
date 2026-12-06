FROM php:8.2-cli-alpine

WORKDIR /app

# Install CA certificates (for TLS MySQL like TiDB Cloud) and PDO MySQL extension
RUN apk add --no-cache ca-certificates && docker-php-ext-install pdo pdo_mysql

# Copy backend and database files
COPY backend ./backend
COPY database ./database

# Ensure uploads directory exists and is writable
RUN mkdir -p /app/backend/public/uploads && chmod -R 775 /app/backend/public/uploads

EXPOSE 8000

# Railway and Render inject $PORT at runtime
CMD ["sh", "-c", "php -S 0.0.0.0:${PORT:-8000} -t backend/public backend/public/index.php"]
