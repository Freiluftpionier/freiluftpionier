# Supabase Schema

## Tabellen

### `events`

Zweck:

- buchbare Termine
- eigene Lebenszyklen unabhängig von redaktionellen Tourprofilen

Wichtige Felder:

- `slug`
- `title`
- `start_at`, `end_at`
- `max_participants`, `current_participants`
- `price_total`, `deposit_amount`
- `booking_opens_at`, `booking_closes_at`
- `status`
- `related_tour_slug`

### `bookings`

Zweck:

- Event-Anfragen
- Unterkunftsanfragen
- später auch Tour- und Firmenanfragen

Wichtige Felder:

- `booking_type`
- `event_id`
- `accommodation_unit_id`
- `customer_name`, `customer_email`, `customer_phone`
- `participants_count`
- `date_from`, `date_to`
- `payment_status`
- `booking_status`
- `privacy_accepted`

### `accommodation_units`

Zweck:

- Einheiten wie Dehnamühle und Wanderrast

### `availability_rules`

Zweck:

- blockierte Zeiträume
- Wartungsfenster
- bereits reservierte Zeiträume

### `contact_requests`

Zweck:

- allgemeine und vorqualifizierte Kontaktanfragen

## Datentypen und Constraints

- UUID Primärschlüssel via `gen_random_uuid()`
- Zeitstempel mit `timestamptz`
- Datumsfelder bei Aufenthalten mit `date`
- Check-Constraints für positive Teilnehmerzahlen und saubere Datumslogik
- `updated_at` via Trigger
- eindeutige Slugs, wo sinnvoll

## Foreign Keys

- `bookings.event_id -> events.id`
- `bookings.accommodation_unit_id -> accommodation_units.id`
- `availability_rules.accommodation_unit_id -> accommodation_units.id`

## Indizes

- `events(status, start_at)`
- `events(slug)`
- `bookings(event_id, booking_status)`
- `bookings(accommodation_unit_id, date_from, date_to)`
- `availability_rules(accommodation_unit_id, blocked_from, blocked_to)`

## RLS-Strategie

Öffentlich lesbar:

- veröffentlichte Veranstaltungen (`events.status = 'scheduled'`)
- aktive Unterkunftseinheiten
- Verfügbarkeitsregeln aktiver Einheiten

Nicht öffentlich lesbar:

- `bookings`
- `contact_requests`

Admin-seitig pflegbar:

- alle Tabellen via `authenticated` + Custom Claim `app_role = admin`

## Schreibstrategie

Bewusst nicht als direkter Client-Zugriff:

- `bookings`
- `contact_requests`

Stattdessen:

- öffentliche Formulare
- serverseitige Astro-Endpunkte
- Schreibzugriff mit Service Role im Backend

Das reduziert Missbrauchsfläche und hält sensible Logik zentral.

## SQL-Dateien

- Schema: `docs/sql/001_initial_schema.sql`
- Demo-Seed: `docs/sql/002_seed_demo_data.sql`
