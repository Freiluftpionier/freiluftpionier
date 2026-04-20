import { getSupabaseServerClient } from './server';
import type {
  AccommodationRequestInput,
  ContactRequestInput,
  EventBookingInput,
  MutationResult,
} from './types';

function createDemoResult(message: string): MutationResult {
  return {
    success: true,
    id: crypto.randomUUID(),
    message,
    demoMode: true,
  };
}

export async function createEventBooking(input: EventBookingInput): Promise<MutationResult> {
  const supabase = getSupabaseServerClient(true);

  if (!supabase) {
    return createDemoResult('Anfrage im Demo-Modus erfasst. Mit Supabase-Keys wird daraus ein echter Datenbankeintrag.');
  }

  const { data: event } = await supabase
    .from('events')
    .select('id, title, max_participants, current_participants, booking_closes_at, status, deposit_amount, price_total')
    .eq('id', input.eventId)
    .maybeSingle();

  if (!event) {
    return {
      success: false,
      message: 'Die Veranstaltung konnte nicht gefunden werden.',
    };
  }

  const remainingSpots = Math.max(event.max_participants - event.current_participants, 0);

  if (event.status !== 'scheduled' || remainingSpots < input.participantsCount) {
    return {
      success: false,
      message: 'Für diese Veranstaltung sind aktuell nicht genügend Plätze verfügbar.',
    };
  }

  if (new Date(event.booking_closes_at) < new Date()) {
    return {
      success: false,
      message: 'Die Buchungsfrist für diese Veranstaltung ist bereits abgelaufen.',
    };
  }

  const { data, error } = await supabase
    .from('bookings')
    .insert({
      booking_type: 'event',
      event_id: input.eventId,
      customer_name: input.customerName,
      customer_email: input.customerEmail,
      customer_phone: input.customerPhone || null,
      participants_count: input.participantsCount,
      amount_total: event.price_total * input.participantsCount,
      deposit_amount: event.deposit_amount * input.participantsCount,
      payment_status: event.deposit_amount > 0 ? 'deposit_pending' : 'unpaid',
      booking_status: 'request_received',
      notes: input.notes || null,
      privacy_accepted: input.privacyAccepted,
    })
    .select('id')
    .single();

  if (error || !data) {
    return {
      success: false,
      message: 'Die Buchungsanfrage konnte derzeit nicht gespeichert werden.',
    };
  }

  return {
    success: true,
    id: data.id,
    message:
      'Die Buchungsanfrage wurde erfasst. Die Teilnehmerzahl wird bewusst erst nach serverseitiger Prüfung verbindlich bestätigt.',
  };
}

export async function createAccommodationRequest(input: AccommodationRequestInput): Promise<MutationResult> {
  const supabase = getSupabaseServerClient(true);

  if (!supabase) {
    return createDemoResult('Übernachtungsanfrage im Demo-Modus erfasst. Mit Supabase-Keys wird sie persistiert.');
  }

  const { data, error } = await supabase
    .from('bookings')
    .insert({
      booking_type: 'accommodation_request',
      accommodation_unit_id: input.accommodationUnitId,
      customer_name: input.customerName,
      customer_email: input.customerEmail,
      customer_phone: input.customerPhone || null,
      participants_count: input.participantsCount,
      date_from: input.dateFrom,
      date_to: input.dateTo,
      payment_status: 'unpaid',
      booking_status: 'request_received',
      notes: input.notes || null,
      privacy_accepted: input.privacyAccepted,
    })
    .select('id')
    .single();

  if (error || !data) {
    return {
      success: false,
      message: 'Die Anfrage für die Unterkunft konnte derzeit nicht gespeichert werden.',
    };
  }

  return {
    success: true,
    id: data.id,
    message: 'Die Anfrage wurde gespeichert und kann nun adminseitig geprüft werden.',
  };
}

export async function createContactRequest(input: ContactRequestInput): Promise<MutationResult> {
  const supabase = getSupabaseServerClient(true);

  if (!supabase) {
    return createDemoResult('Kontaktanfrage im Demo-Modus erfasst. Mit Supabase-Keys wird sie in Supabase gespeichert.');
  }

  const { data, error } = await supabase
    .from('contact_requests')
    .insert({
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
      request_type: input.requestType,
    })
    .select('id')
    .single();

  if (error || !data) {
    return {
      success: false,
      message: 'Die Kontaktanfrage konnte derzeit nicht gespeichert werden.',
    };
  }

  return {
    success: true,
    id: data.id,
    message: 'Vielen Dank. Die Nachricht wurde gespeichert und kann beantwortet werden.',
  };
}
