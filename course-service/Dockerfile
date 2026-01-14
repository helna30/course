FROM php:8.2-fpm

# Install dependensi sistem dan driver PostgreSQL
RUN apt-get update && apt-get install -y libpq-dev \
    && docker-php-ext-install pdo pdo_pgsql

WORKDIR /var/www
COPY . .

# Jalankan server internal PHP
CMD php -S 0.0.0.0:8000 -t public
