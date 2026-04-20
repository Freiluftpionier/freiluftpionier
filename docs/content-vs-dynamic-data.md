# Content vs Dynamic Data

## Grundsatz

FreiluftPionier trennt bewusst zwischen langfristig redaktionellen Inhalten und kurzfristig veränderlichen Daten.

## Astro Content Collections

Pfad: `frontend/src/content`

Verwendet für:

- `tours`
  - Tourenprofile
  - SEO-Texte
  - Highlights, Ausrüstung, Schwierigkeitsgrad
  - Outdooractive-Referenzen
- `blog`
  - Magazin, Reiseberichte, Content-Marketing
- `tips`
  - Tipps & Tricks, Ausrüstung, Naturverhalten
- `offers`
  - Angebots- und Landing-Inhalte für feste Angebotsseiten

Warum statisch:

- versionierbar im Git-Workflow
- ideal für SEO und redaktionelle Qualität
- keine unnötige Datenbankabhängigkeit
- einfach lokal entwickelbar

## Supabase-Daten

Pfad im Frontend:

- `frontend/src/lib/supabase/queries.ts`
- `frontend/src/lib/supabase/mutations.ts`
- `frontend/src/lib/supabase/types.ts`

Verwendet für:

- `events`
  - buchbare, terminbezogene Veranstaltungen
- `bookings`
  - Veranstaltungsanfragen
  - Unterkunftsanfragen
  - spätere Tour- oder Firmenanfragen
- `accommodation_units`
  - Dehnamühle
  - Wanderrast
- `availability_rules`
  - Sperrzeiten
  - reservierte Zeiträume
  - Wartungsfenster
- `contact_requests`
  - Kontakt- und Erstgespräche

Warum dynamisch:

- Daten ändern sich laufend
- Buchungs- und Verfügbarkeitslogik braucht serverseitige Validierung
- personenbezogene Daten dürfen nicht als statischer Content verwaltet werden

## Statisch vs dynamisch nach Route

- statisch bzw. redaktionell:
  - `/`
  - `/angebote`
  - `/angebote/[slug]`
  - `/touren`
  - `/touren/[slug]`
  - `/blog`
  - `/blog/[slug]`
  - `/tipps`
  - `/tipps/[slug]`
  - `/ueber-mich`
  - `/impressum`
  - `/datenschutz`
- dynamisch oder teildynamisch:
  - `/veranstaltungen`
  - `/veranstaltungen/[slug]`
  - `/buchen`
  - `/kontakt`
  - `/api/bookings/event`
  - `/api/bookings/accommodation`
  - `/api/contact`

## Demo-Fallback

Ohne konfigurierte Supabase-Zugangsdaten nutzt das Projekt lokale Demo-Daten in `frontend/src/lib/supabase/demo-data.ts`.

Das ist bewusst so gelöst, damit:

- der erste Start sofort glaubwürdig aussieht
- das Frontend unabhängig von Supabase entwickelt werden kann
- die Architektur sichtbar bleibt, auch bevor echte Produktionsdaten existieren
