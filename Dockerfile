Image: trafex/alpine-nginx-php7
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80 443
