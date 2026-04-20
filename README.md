# FreiluftPionier

Schlanke Premium-Website für einen Wanderführer im Raum Jena / Ostthüringen. Das System kombiniert eine content-starke Astro-Architektur mit wenigen, gezielt serverseitig abgesicherten Modulen für Veranstaltungen, Buchungsanfragen und Verfügbarkeiten.

Wichtiger Hinweis zum Workspace: Der eigentliche Projektstand wurde unter `/home/markus/apps/freiluftpionier` aufgebaut, weil der ursprünglich gewünschte Pfad `/home/Freiluftpionier` in dieser Session nicht beschreibbar war.

## Stack

- Astro 5 mit SSR über `@astrojs/node`
- TypeScript strict
- Tailwind CSS
- Astro Content Collections für redaktionelle Inhalte
- punktuelle Interaktivität über Astro Islands + React
- Supabase / PostgreSQL für dynamische Daten
- Zod für Formularvalidierung

## Architekturentscheidung

Das Projekt ist bewusst keine schwere Web-App.

- Redaktionelle Inhalte liegen in Astro Content Collections:
  - `tours`
  - `blog`
  - `tips`
  - `offers`
- Dynamische Daten liegen in Supabase:
  - `events`
  - `bookings`
  - `accommodation_units`
  - `availability_rules`
  - `contact_requests`
- Sensible Schreibvorgänge laufen über serverseitige Astro-Endpunkte:
  - `POST /api/bookings/event`
  - `POST /api/bookings/accommodation`
  - `POST /api/contact`
- Ohne konfigurierte Supabase-Keys arbeitet das Frontend lokal mit Demo-Daten aus `frontend/src/lib/supabase/demo-data.ts`.

## Ordnerstruktur

```text
/home/markus/apps/freiluftpionier
  README.md
  .env.example
  /docs
    booking-architecture.md
    content-vs-dynamic-data.md
    supabase-schema.md
    /sql
      001_initial_schema.sql
      002_seed_demo_data.sql
  /frontend
    .env.example
    astro.config.mjs
    tailwind.config.mjs
    /public
    /src
      /components
      /content
      /layouts
      /lib
      /pages
      /styles
```

## Dev lokal auf diesem Server

```bash
cd /home/markus/dev/freiluftpionier/frontend
npm install
cp .env.example .env
npm run dev
```

Optionale Checks:

```bash
npm run check
npm run build
```

## ENV-Variablen

Die Vorlagen liegen in:

- `/home/markus/dev/freiluftpionier/.env.example`
- `/home/markus/dev/freiluftpionier/frontend/.env.example`
- `/home/markus/dev/freiluftpionier/frontend/.env.production.example`

Benötigte Variablen:

- `PUBLIC_SITE_URL`
- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `PUBLIC_OUTDOORACTIVE_EMBED_BASE`
- `CONTACT_EMAIL`

Wichtig: `SUPABASE_SERVICE_ROLE_KEY` niemals im Browser verwenden.

## Supabase-Einrichtung

1. Neues Supabase-Projekt anlegen.
2. SQL aus `docs/sql/001_initial_schema.sql` ausführen.
3. Optional Demo-Daten aus `docs/sql/002_seed_demo_data.sql` einspielen.
4. Keys in `frontend/.env` eintragen.
5. Danach liefern Veranstaltungslisten, Detailseiten und Form-Endpunkte echte Datenbankdaten.

## Lokale Entwicklung

- Redaktionelle Inhalte werden in `frontend/src/content` gepflegt.
- Ohne Supabase-ENV startet das Projekt trotzdem mit Demo-Daten.
- Die redaktionellen Slugs kommen aus den Content-Entries selbst.
- Veranstaltungen und Unterkunftslogik sind absichtlich schlank gehalten und eher als Anfrage- statt Direktbuchungssystem umgesetzt.

## Deployment-Struktur

Die App ist als Astro-SSR-Projekt mit Node-Adapter aufgebaut und jetzt in zwei Betriebsmodi getrennt:

- Dev auf diesem Server: lokaler Checkout unter `/home/markus/dev/freiluftpionier`
- Prod auf dem Hosting-Server: Deployment nach `/home/markus/apps/freiluftpionier`
- Produktionsprozess: PM2 startet `frontend/dist/server/entry.mjs` auf `127.0.0.1:4321`
- Hestia/Nginx proxyt die Hauptdomain auf diesen lokalen Node-Prozess
- Das bestehende `/dev`-Proxy-Setup kann parallel fuer Vorschauzwecke bestehen bleiben

### Production deployen

```bash
cd /home/markus/dev/freiluftpionier
cp .deploy.env.example .deploy.env
cp frontend/.env.production.example frontend/.env.production
./scripts/deploy_hosting.sh
```

### GitHub

Die vorgesehene Remote ist:

```bash
git@github.com:Freiluftpionier/freiluftpionier.git
```

Vor Livegang zusätzlich prüfen:

- echte rechtliche Texte in `/impressum` und `/datenschutz`
- echte Bilder / OG-Grafiken
- echtes Kontaktziel in `CONTACT_EMAIL`
- Captcha / Rate Limiting für öffentliche Form-Endpunkte
- Mailversand und Zahlungsanbieter

## Nächster sinnvoller Ausbau

- transaktionale Event-Buchung per Postgres-Funktion oder RPC
- Admin-Backoffice für Event- und Verfügbarkeitsverwaltung
- Mail-Bestätigungen
- Zahlungsanbieter für Anzahlungen
- echte Outdooractive-Konfiguration
- Redaktionsworkflow für Landingpages und Magazinserien
