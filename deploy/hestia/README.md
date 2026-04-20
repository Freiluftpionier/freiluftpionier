# Hestia Deployment für `freiluftpionier.de`

## Ziel

- `https://freiluftpionier.de/` proxyt auf die produktive Astro-SSR-App auf Port `4321`
- `https://freiluftpionier.de/dev/` kann optional weiter auf den Astro-Dev-Server auf Port `4322` zeigen

## Voraussetzungen

- Hestia-Domain gehört dem User `Freiluftpionier`
- Root-Rechte für das Kopieren der Include-Dateien
- Produktionsprozess läuft lokal auf `127.0.0.1:4321`
- Optionaler Dev-Prozess läuft lokal auf `127.0.0.1:4322`

## Prod-Includes kopieren

```bash
cp /home/markus/apps/freiluftpionier/deploy/hestia/freiluftpionier.de/nginx.conf_prod.inc \
  /home/Freiluftpionier/conf/web/freiluftpionier.de/nginx.conf

cp /home/markus/apps/freiluftpionier/deploy/hestia/freiluftpionier.de/nginx.ssl.conf_prod.inc \
  /home/Freiluftpionier/conf/web/freiluftpionier.de/nginx.ssl.conf
```

## Dev-Server starten

```bash
cd /home/markus/apps/freiluftpionier/frontend
PUBLIC_BASE_PATH=/dev npm run dev:hestia
```

## Include-Dateien kopieren

```bash
cp /home/markus/apps/freiluftpionier/deploy/hestia/freiluftpionier.de/nginx.conf_dev.inc \
  /home/Freiluftpionier/conf/web/freiluftpionier.de/nginx.conf_dev.inc

cp /home/markus/apps/freiluftpionier/deploy/hestia/freiluftpionier.de/nginx.ssl.conf_dev.inc \
  /home/Freiluftpionier/conf/web/freiluftpionier.de/nginx.ssl.conf_dev.inc
```

## Webserver neu laden

```bash
systemctl reload nginx
systemctl reload apache2
```

## Warum `PUBLIC_BASE_PATH=/dev`

Damit:

- Navigation innerhalb des Astro-Frontends unter `/dev` bleibt
- API-Requests ebenfalls unter `/dev/api/...` laufen
- Dev-Bundles und Vite-Assets korrekt unter dem Subpfad aufgelöst werden

Zusätzlich proxyt das Include bewusst auch die Root-Devpfade von Vite:

- `/@vite/`
- `/@fs/`
- `/src/`
- `/node_modules/`
- `/_astro/`
