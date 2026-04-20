insert into public.accommodation_units (
  id,
  slug,
  title,
  description,
  capacity,
  pricing_info,
  booking_type,
  active
)
values
  (
    'd98da588-111f-40d2-b793-a23f5331b6be',
    'dehnamuehle',
    'Dehnamühle',
    'Ruhiges Basecamp für Kleingruppen, naturverbundene Firmenformate und mehrtägige Wanderungen.',
    8,
    'ab 280 EUR pro Nacht für Kleingruppen, individuelle Kalkulation nach Format',
    'request',
    true
  ),
  (
    'c615649d-1f77-4dd5-9f3e-5d17d73fe86d',
    'wanderrast',
    'Wanderrast',
    'Schlanke Unterkunftseinheit für Etappenwandernde, Kurzformate und naturnahe Pausen.',
    4,
    'ab 95 EUR pro Nacht, Anfrage mit Wunschzeitraum',
    'request',
    true
  )
on conflict (id) do nothing;

insert into public.availability_rules (
  id,
  accommodation_unit_id,
  blocked_from,
  blocked_to,
  rule_type,
  note
)
values
  (
    'f58cfd8c-a8eb-4cef-8ae5-f5fd9fcd6df0',
    'd98da588-111f-40d2-b793-a23f5331b6be',
    '2026-05-28',
    '2026-05-31',
    'reserved',
    'Firmenformat'
  ),
  (
    '63441253-df16-47f8-91f3-09d608311841',
    'd98da588-111f-40d2-b793-a23f5331b6be',
    '2026-06-18',
    '2026-06-21',
    'maintenance',
    'Wartungsfenster'
  ),
  (
    '8dcf7c18-f419-4761-b7bb-bf5a0b2d6a8a',
    'c615649d-1f77-4dd5-9f3e-5d17d73fe86d',
    '2026-05-09',
    '2026-05-11',
    'reserved',
    'Wochenendbelegung'
  )
on conflict (id) do nothing;

insert into public.events (
  id,
  slug,
  title,
  short_description,
  long_description,
  start_at,
  end_at,
  location,
  max_participants,
  current_participants,
  price_total,
  deposit_amount,
  booking_opens_at,
  booking_closes_at,
  status,
  hero_image_url,
  related_tour_slug
)
values
  (
    '7b18dfe2-6186-4aa8-bc5b-001f85f6cb98',
    'saale-expedition-mai-2026',
    'Historische Saale-Expedition | Frühsommertermin',
    'Buchbarer Frühsommertermin der Signature-Tour mit kleiner Gruppe und erzählerischem Fokus.',
    'Ein kuratierter Tagestermin entlang der Saale mit Panorama, Regionalgeschichte und bewusst gesetzten Erzählmomenten.',
    '2026-05-23T08:30:00+00',
    '2026-05-23T14:00:00+00',
    'Jena, Treffpunkt Lobdeburgblick',
    12,
    7,
    89,
    25,
    '2026-04-01T08:00:00+00',
    '2026-05-20T18:00:00+00',
    'scheduled',
    '/patterns/topography.svg',
    'historische-saale-expedition'
  ),
  (
    '012c3e28-acb0-40c6-a0cf-7fc385d7670e',
    'kunitzburg-familientermin-juni-2026',
    'Familienrunde zur Kunitzburg | Sommermorgen',
    'Locker geführter Familientermin mit kurzen Etappen und kindgerechter Vermittlung.',
    'Ein bewusst leicht gehaltenes Format für Familien, Großeltern und kleine Gruppen mit Kindern.',
    '2026-06-07T07:45:00+00',
    '2026-06-07T10:30:00+00',
    'Jena-Kunitz',
    15,
    8,
    42,
    0,
    '2026-04-10T08:00:00+00',
    '2026-06-05T18:00:00+00',
    'scheduled',
    '/patterns/topography.svg',
    'kunitzburg-familienrunde'
  ),
  (
    '2408aef1-ff1e-4e01-9674-c706cbe4fed1',
    'schieferpfade-wochenende-juli-2026',
    'Schieferpfade-Wochenende',
    'Anspruchsvollere Tageswanderung mit Option auf Folgetag und Übernachtungsanfrage.',
    'Ein intensiver Wandertag mit Erweiterungsoption für Gäste, die das Schiefergebirge inhaltlich und körperlich erleben möchten.',
    '2026-07-11T08:00:00+00',
    '2026-07-11T15:30:00+00',
    'Raum Saalfeld / Schiefergebirge',
    10,
    4,
    119,
    35,
    '2026-04-20T08:00:00+00',
    '2026-07-05T18:00:00+00',
    'scheduled',
    '/patterns/topography.svg',
    'schieferpfade-im-thueringer-wald'
  )
on conflict (id) do nothing;
