#!/usr/bin/env bash
set -euo pipefail

APP_ROOT="/home/markus/apps/freiluftpionier"
DOMAIN_USER="Freiluftpionier"
DOMAIN="freiluftpionier.de"
WEBROOT="/home/${DOMAIN_USER}/web/${DOMAIN}/public_html"
CONFROOT="/home/${DOMAIN_USER}/conf/web/${DOMAIN}"

install -d "${CONFROOT}"
install -m 0644 "${APP_ROOT}/deploy/hestia/${DOMAIN}/nginx.conf_prod.inc" "${CONFROOT}/nginx.conf"
install -m 0644 "${APP_ROOT}/deploy/hestia/${DOMAIN}/nginx.ssl.conf_prod.inc" "${CONFROOT}/nginx.ssl.conf"
install -m 0644 "${APP_ROOT}/deploy/hestia/${DOMAIN}/nginx.conf_dev.inc" "${CONFROOT}/nginx.conf_dev.inc"
install -m 0644 "${APP_ROOT}/deploy/hestia/${DOMAIN}/nginx.ssl.conf_dev.inc" "${CONFROOT}/nginx.ssl.conf_dev.inc"

cd "${APP_ROOT}/frontend"
if pm2 describe freiluftpionier >/dev/null 2>&1; then
  sudo -u markus pm2 reload freiluftpionier --update-env
else
  sudo -u markus env DEPLOY_PM2_NAME=freiluftpionier DEPLOY_BIND_HOST=127.0.0.1 DEPLOY_APP_PORT=4321 pm2 start ecosystem.config.cjs --only freiluftpionier
fi
sudo -u markus env PUBLIC_BASE_PATH=/dev npm run dev:hestia >/tmp/freiluftpionier-dev.log 2>&1 &

systemctl reload nginx
systemctl reload apache2 || true

echo "Produktiv-Proxy gesetzt, PM2-App aktualisiert und Dev-Server fuer /dev gestartet."
