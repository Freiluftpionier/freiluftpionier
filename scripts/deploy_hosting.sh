#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="$ROOT_DIR/frontend"
DEPLOY_ENV_FILE="$ROOT_DIR/.deploy.env"

require_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Fehler: '$1' ist nicht installiert." >&2
    exit 1
  fi
}

if [[ -f "$DEPLOY_ENV_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$DEPLOY_ENV_FILE"
fi

DEPLOY_SSH_HOST="${DEPLOY_SSH_HOST:-hosting}"
DEPLOY_APP_DIR="${DEPLOY_APP_DIR:-/home/markus/apps/freiluftpionier}"
DEPLOY_PM2_NAME="${DEPLOY_PM2_NAME:-freiluftpionier}"
DEPLOY_APP_PORT="${DEPLOY_APP_PORT:-4321}"
DEPLOY_BIND_HOST="${DEPLOY_BIND_HOST:-127.0.0.1}"
DEPLOY_HEALTHCHECK_HOST="${DEPLOY_HEALTHCHECK_HOST:-127.0.0.1}"
DEPLOY_HEALTHCHECK_PATH="${DEPLOY_HEALTHCHECK_PATH:-/}"

if [[ ! -d "$APP_DIR" ]]; then
  echo "Fehler: App-Verzeichnis '$APP_DIR' nicht gefunden." >&2
  exit 1
fi

if [[ ! -f "$APP_DIR/.env.production" ]]; then
  echo "Fehler: '$APP_DIR/.env.production' fehlt. Die Produktionswerte muessen lokal gepflegt werden." >&2
  exit 1
fi

require_cmd rsync
require_cmd ssh

ssh "$DEPLOY_SSH_HOST" "mkdir -p '$DEPLOY_APP_DIR'"

rsync -az --delete \
  --exclude '.git/' \
  --exclude '.astro/' \
  --exclude 'dist/' \
  --exclude 'node_modules/' \
  --exclude '.env' \
  --exclude '.env.local' \
  "$ROOT_DIR/" "$DEPLOY_SSH_HOST:$DEPLOY_APP_DIR/"

ssh "$DEPLOY_SSH_HOST" "
  set -euo pipefail
  cd '$DEPLOY_APP_DIR/frontend'
  cp .env.production .env
  npm ci
  npm run build
  if pm2 describe '$DEPLOY_PM2_NAME' >/dev/null 2>&1; then
    DEPLOY_PM2_NAME='$DEPLOY_PM2_NAME' \
    DEPLOY_BIND_HOST='$DEPLOY_BIND_HOST' \
    DEPLOY_APP_PORT='$DEPLOY_APP_PORT' \
    pm2 start ecosystem.config.cjs --only '$DEPLOY_PM2_NAME' --update-env
  else
    DEPLOY_PM2_NAME='$DEPLOY_PM2_NAME' \
    DEPLOY_BIND_HOST='$DEPLOY_BIND_HOST' \
    DEPLOY_APP_PORT='$DEPLOY_APP_PORT' \
    pm2 start ecosystem.config.cjs --only '$DEPLOY_PM2_NAME'
  fi
  pm2 save --force
  for attempt in 1 2 3 4 5 6 7 8 9 10; do
    if curl -fsS 'http://$DEPLOY_HEALTHCHECK_HOST:$DEPLOY_APP_PORT$DEPLOY_HEALTHCHECK_PATH' >/dev/null 2>&1; then
      exit 0
    fi
    sleep 1
  done
  echo 'Healthcheck fehlgeschlagen.' >&2
  exit 1
"

echo "Deploy abgeschlossen: $DEPLOY_SSH_HOST:$DEPLOY_APP_DIR ($DEPLOY_PM2_NAME)"
