import type { APIRoute } from 'astro';
import { createEventBooking } from '../../../lib/supabase/mutations';
import { eventBookingSchema } from '../../../lib/supabase/validators';

function normalizePayload(payload: Record<string, unknown>) {
  return {
    ...payload,
    privacyAccepted:
      payload.privacyAccepted === true ||
      payload.privacyAccepted === 'true' ||
      payload.privacyAccepted === 'on',
  };
}

export const POST: APIRoute = async ({ request }) => {
  const payload = normalizePayload(await request.json());
  const parsed = eventBookingSchema.safeParse(payload);

  if (!parsed.success) {
    return Response.json(
      {
        message: parsed.error.issues[0]?.message ?? 'Ungültige Eingaben.',
      },
      { status: 400 },
    );
  }

  const result = await createEventBooking(parsed.data);
  return Response.json(result, { status: result.success ? 200 : 400 });
};
