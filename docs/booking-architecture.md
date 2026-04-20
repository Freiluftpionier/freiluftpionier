# Booking Architecture

## Zielbild

FreiluftPionier nutzt keine komplexe Hotel- oder Ticketing-Engine. Stattdessen gibt es eine klare, robuste Anfragearchitektur mit späterer Erweiterbarkeit.

## Veranstaltungsbuchung

Frontend:

- Route: `/veranstaltungen/[slug]`
- Island: `EventBookingIsland.tsx`
- API: `POST /api/bookings/event`

Serverseitiger Ablauf:

1. Formular sendet JSON an den Astro-Endpunkt.
2. Zod validiert Eingaben serverseitig.
3. Der Endpunkt ruft `createEventBooking()` auf.
4. Dort wird die Veranstaltung noch einmal serverseitig geprüft:
   - Status
   - Buchungsfrist
   - freie Plätze laut aktuellem Datensatz
5. Es wird ein Eintrag in `bookings` mit Status `request_received` angelegt.

Wichtig:

- `current_participants` wird absichtlich nicht blind im Client erhöht.
- Diese erste Version behandelt Buchungen als belastbare Anfragen.
- Die verbindliche Platzbestätigung bleibt serverseitig bzw. adminseitig.

## Race Conditions

Aktueller Stand:

- serverseitige Prüfung vor Insert
- keine clientseitige Überschreibung von Teilnehmerzahlen
- noch keine transaktionale Reservierung

Empfohlener nächster Schritt:

- Postgres-Funktion oder Supabase RPC
- Prüfung und Insert in einem atomaren Schritt
- optional Wartelistenlogik

## Unterkunft / Wanderrast

Frontend:

- Route: `/buchen`
- Island: `AvailabilityCalendarIsland.tsx`
- API: `POST /api/bookings/accommodation`

Logik:

- `accommodation_units` liefern die buchbaren Einheiten
- `availability_rules` liefern blockierte oder reservierte Zeiträume
- das Formular erzeugt eine Anfrage in `bookings`

Bewusste Vereinfachung:

- keine tagesgenaue Preisengine
- keine automatische Verfügbarkeitsreservierung
- keine OTA-/Hotel-Logik

## Kontaktanfragen

Frontend:

- Route: `/kontakt`
- Island: `ContactFormIsland.tsx`
- API: `POST /api/contact`

Ziel:

- zentrale serverseitige Erfassung
- späterer Ausbau in Richtung CRM-nahe Datensammlung

## Warum Server-Endpunkte statt Direktzugriff

Für Buchungen und Kontaktanfragen sind serverseitige Astro-Endpunkte die bevorzugte Variante, weil sie:

- Validierung zentral bündeln
- Service-Role-Key im Backend halten
- spätere Mail-, Rate-Limit- und Payment-Integrationen erleichtern
- keine unkontrollierten direkten Client-Inserts auf sensible Tabellen verlangen

## Ausbaupfade

- E-Mail-Bestätigungen nach erfolgreichem Insert
- Payment Provider für Anzahlungen
- Admin-Freigabe und Statuswechsel
- Warteliste
- Captcha / Rate Limiting
- Admin-Dashboard auf Basis von Supabase Auth
