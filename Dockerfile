FROM trafex/alpine-nginx-php7
COPY . /var/www/nginx/html
EXPOSE 8080 443
