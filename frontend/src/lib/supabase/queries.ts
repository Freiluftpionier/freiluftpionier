import {
  demoAccommodationUnits,
  demoAvailabilityRules,
  demoEvents,
} from './demo-data';
import { getSupabaseServerClient } from './server';
import type { AccommodationUnitRecord, AvailabilityRuleRecord, EventRecord } from './types';

export function getAvailableSpots(event: EventRecord) {
  return Math.max(event.max_participants - event.current_participants, 0);
}

export async function getUpcomingEvents(): Promise<EventRecord[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return demoEvents;
  }

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('status', 'scheduled')
    .gte('start_at', new Date().toISOString())
    .order('start_at', { ascending: true });

  if (error || !data) {
    return demoEvents;
  }

  return data as EventRecord[];
}

export async function getEventBySlug(slug: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return demoEvents.find((event) => event.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from('events')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  return (data as EventRecord | null) ?? demoEvents.find((event) => event.slug === slug) ?? null;
}

export async function getActiveAccommodationUnits(): Promise<AccommodationUnitRecord[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return demoAccommodationUnits;
  }

  const { data, error } = await supabase
    .from('accommodation_units')
    .select('*')
    .eq('active', true)
    .order('title');

  if (error || !data) {
    return demoAccommodationUnits;
  }

  return data as AccommodationUnitRecord[];
}

export async function getAvailabilityRules(): Promise<AvailabilityRuleRecord[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return demoAvailabilityRules;
  }

  const { data, error } = await supabase
    .from('availability_rules')
    .select('*')
    .order('blocked_from');

  if (error || !data) {
    return demoAvailabilityRules;
  }

  return data as AvailabilityRuleRecord[];
}
