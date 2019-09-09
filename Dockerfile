FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80 81 443
COPY nginx.conf /etc/nginx/nginx.conf
