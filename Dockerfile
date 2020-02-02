FROM trafex/alpine-nginx-php7
COPY . /var/www/html
EXPOSE 8080 443
