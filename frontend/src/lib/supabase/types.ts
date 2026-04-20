export type EventStatus = 'draft' | 'scheduled' | 'sold_out' | 'cancelled';
export type BookingType = 'event' | 'accommodation_request' | 'tour_request';
export type PaymentStatus = 'unpaid' | 'deposit_pending' | 'partially_paid' | 'paid' | 'refunded';
export type BookingStatus = 'request_received' | 'pending_review' | 'confirmed' | 'waitlist' | 'cancelled';
export type AvailabilityRuleType = 'blocked' | 'maintenance' | 'reserved';

export interface EventRecord {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  long_description: string;
  start_at: string;
  end_at: string;
  location: string;
  max_participants: number;
  current_participants: number;
  price_total: number;
  deposit_amount: number;
  booking_opens_at: string;
  booking_closes_at: string;
  status: EventStatus;
  hero_image_url: string;
  related_tour_slug?: string | null;
  created_at: string;
  updated_at: string;
}

export interface BookingRecord {
  id: string;
  booking_type: BookingType;
  event_id?: string | null;
  accommodation_unit_id?: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone?: string | null;
  participants_count: number;
  date_from?: string | null;
  date_to?: string | null;
  amount_total?: number | null;
  deposit_amount?: number | null;
  payment_status: PaymentStatus;
  booking_status: BookingStatus;
  notes?: string | null;
  privacy_accepted: boolean;
  created_at: string;
  updated_at: string;
}

export interface AccommodationUnitRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  capacity: number;
  pricing_info: string;
  booking_type: 'request' | 'direct';
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AvailabilityRuleRecord {
  id: string;
  accommodation_unit_id: string;
  blocked_from: string;
  blocked_to: string;
  rule_type: AvailabilityRuleType;
  note?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactRequestRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  request_type: string;
  created_at: string;
}

export interface EventBookingInput {
  eventId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  participantsCount: number;
  notes?: string;
  privacyAccepted: boolean;
}

export interface AccommodationRequestInput {
  accommodationUnitId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  participantsCount: number;
  dateFrom: string;
  dateTo: string;
  notes?: string;
  privacyAccepted: boolean;
}

export interface ContactRequestInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  requestType: string;
}

export interface MutationResult {
  success: boolean;
  id?: string;
  message: string;
  demoMode?: boolean;
}
