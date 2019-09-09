FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80 443
COPY nginx.conf /etc/nginx/nginx.conf
