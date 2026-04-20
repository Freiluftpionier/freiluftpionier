import type { APIRoute } from 'astro';
import { createContactRequest } from '../../lib/supabase/mutations';
import { contactRequestSchema } from '../../lib/supabase/validators';

export const POST: APIRoute = async ({ request }) => {
  const payload = await request.json();
  const parsed = contactRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return Response.json(
      {
        message: parsed.error.issues[0]?.message ?? 'Ungültige Eingaben.',
      },
      { status: 400 },
    );
  }

  const result = await createContactRequest(parsed.data);
  return Response.json(result, { status: result.success ? 200 : 400 });
};
