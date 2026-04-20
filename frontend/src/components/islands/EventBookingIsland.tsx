import { useState } from 'react';
import type { FormEvent } from 'react';
import { withBase } from '../../lib/utils';

interface Props {
  eventId: string;
  availableSpots: number;
  depositAmount: number;
}

type SubmissionState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
};

export default function EventBookingIsland({ eventId, availableSpots, depositAmount }: Props) {
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ status: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState({ status: 'loading' });

    const formData = new FormData(event.currentTarget);
    const payload = {
      eventId,
      customerName: String(formData.get('customerName') ?? ''),
      customerEmail: String(formData.get('customerEmail') ?? ''),
      customerPhone: String(formData.get('customerPhone') ?? ''),
      participantsCount: Number(formData.get('participantsCount') ?? 1),
      notes: String(formData.get('notes') ?? ''),
      privacyAccepted: formData.get('privacyAccepted') === 'on',
    };

    const response = await fetch(withBase('/api/bookings/event'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      setSubmissionState({ status: 'error', message: result.message });
      return;
    }

    setSubmissionState({ status: 'success', message: result.message });
    event.currentTarget.reset();
  }

  return (
    <div className="surface-card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-pine">Buchungsanfrage</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Verfügbare Plätze: {availableSpots}.{depositAmount > 0 ? ` Anzahlung pro Person: ${new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(depositAmount)}.` : ''}
          </p>
        </div>
      </div>

      <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input name="customerName" required placeholder="Name" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
          <input name="customerEmail" type="email" required placeholder="E-Mail" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <input name="customerPhone" placeholder="Telefon" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
          <input name="participantsCount" type="number" min={1} max={Math.max(availableSpots, 1)} defaultValue={1} className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
        </div>
        <textarea name="notes" rows={4} placeholder="Hinweise zur Gruppe, Rückfragen oder gewünschte Kontaktzeit" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
        <label className="flex items-start gap-3 rounded-2xl border border-brand-100 px-4 py-3 text-sm leading-6 text-slate-700">
          <input name="privacyAccepted" type="checkbox" required className="mt-1" />
          Ich akzeptiere die Verarbeitung meiner Angaben gemäß Datenschutzerklärung.
        </label>
        <button
          type="submit"
          disabled={submissionState.status === 'loading' || availableSpots === 0}
          className="inline-flex w-fit rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submissionState.status === 'loading' ? 'Wird gesendet...' : 'Buchungsanfrage senden'}
        </button>
      </form>

      {submissionState.status !== 'idle' && (
        <p
          className={`mt-4 text-sm leading-7 ${
            submissionState.status === 'success' ? 'text-brand-700' : 'text-red-600'
          }`}
          aria-live="polite"
        >
          {submissionState.message}
        </p>
      )}
    </div>
  );
}
