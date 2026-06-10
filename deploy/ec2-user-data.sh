#!/bin/bash
set -euxo pipefail

export DEBIAN_FRONTEND=noninteractive

apt-get update
apt-get install -y ca-certificates curl git nginx

curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs

APP_DIR=/opt/nursery-gift-assistant
WEB_DIR=/var/www/nursery-gift-assistant

rm -rf "$APP_DIR"
git clone https://github.com/peijuan0520-max/nursery-gift-assistant.git "$APP_DIR"

cd "$APP_DIR"
npm ci || npm install
npm run build

rm -rf "$WEB_DIR"
mkdir -p "$WEB_DIR"
cp -R dist/. "$WEB_DIR"/
chown -R www-data:www-data "$WEB_DIR"

cat >/etc/nginx/sites-available/nursery-gift-assistant <<'NGINX'
server {
  listen 80 default_server;
  listen [::]:80 default_server;
  server_name _;
  root /var/www/nursery-gift-assistant;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location ~* \.(?:css|js|png|jpg|jpeg|gif|svg|ico|woff2?)$ {
    expires 7d;
    add_header Cache-Control "public, max-age=604800";
    try_files $uri =404;
  }
}
NGINX

rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/nursery-gift-assistant /etc/nginx/sites-enabled/nursery-gift-assistant
nginx -t
systemctl enable nginx
systemctl restart nginx
