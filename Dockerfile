FROM nginx:alpine
COPY index.html favicon.svg robots.txt sitemap.xml /usr/share/nginx/html/
