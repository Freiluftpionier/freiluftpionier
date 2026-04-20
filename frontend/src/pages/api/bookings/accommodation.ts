import type { APIRoute } from 'astro';
import { createAccommodationRequest } from '../../../lib/supabase/mutations';
import { accommodationRequestSchema } from '../../../lib/supabase/validators';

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
  const parsed = accommodationRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return Response.json(
      {
        message: parsed.error.issues[0]?.message ?? 'Ungültige Eingaben.',
      },
      { status: 400 },
    );
  }

  const result = await createAccommodationRequest(parsed.data);
  return Response.json(result, { status: result.success ? 200 : 400 });
};
