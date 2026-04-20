import { z } from 'zod';

export const eventBookingSchema = z.object({
  eventId: z.uuid(),
  customerName: z.string().min(2, 'Bitte einen Namen angeben.'),
  customerEmail: z.email('Bitte eine gültige E-Mail-Adresse angeben.'),
  customerPhone: z.string().min(6, 'Bitte eine Telefonnummer angeben.').optional().or(z.literal('')),
  participantsCount: z.coerce.number().int().min(1).max(12),
  notes: z.string().max(2000).optional().or(z.literal('')),
  privacyAccepted: z.boolean().refine((value) => value, 'Bitte der Datenschutzerklärung zustimmen.'),
});

export const accommodationRequestSchema = z.object({
  accommodationUnitId: z.uuid(),
  customerName: z.string().min(2, 'Bitte einen Namen angeben.'),
  customerEmail: z.email('Bitte eine gültige E-Mail-Adresse angeben.'),
  customerPhone: z.string().min(6, 'Bitte eine Telefonnummer angeben.').optional().or(z.literal('')),
  participantsCount: z.coerce.number().int().min(1).max(12),
  dateFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Bitte ein gültiges Anreisedatum angeben.'),
  dateTo: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Bitte ein gültiges Abreisedatum angeben.'),
  notes: z.string().max(2000).optional().or(z.literal('')),
  privacyAccepted: z.boolean().refine((value) => value, 'Bitte der Datenschutzerklärung zustimmen.'),
}).refine((value) => new Date(value.dateTo) > new Date(value.dateFrom), {
  message: 'Das Abreisedatum muss nach dem Anreisedatum liegen.',
  path: ['dateTo'],
});

export const contactRequestSchema = z.object({
  name: z.string().min(2, 'Bitte einen Namen angeben.'),
  email: z.email('Bitte eine gültige E-Mail-Adresse angeben.'),
  subject: z.string().min(3, 'Bitte einen Betreff angeben.'),
  message: z.string().min(12, 'Bitte eine aussagekräftige Nachricht schreiben.').max(4000),
  requestType: z.string().min(2),
});
