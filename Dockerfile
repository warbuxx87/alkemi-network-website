FROM trafex/alpine-nginx-php7
COPY . /usr/share/nginx/html
EXPOSE 8080 443
