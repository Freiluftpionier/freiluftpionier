import { useState } from 'react';
import type { FormEvent } from 'react';
import { withBase } from '../../lib/utils';

type SubmissionState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
};

export default function ContactFormIsland() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ status: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState({ status: 'loading' });

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      subject: String(formData.get('subject') ?? ''),
      message: String(formData.get('message') ?? ''),
      requestType: String(formData.get('requestType') ?? 'allgemein'),
    };

    const response = await fetch(withBase('/api/contact'), {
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
      <h2 className="font-serif text-3xl text-pine">Kontakt aufnehmen</h2>
      <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input name="name" required placeholder="Name" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
          <input name="email" type="email" required placeholder="E-Mail" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
        </div>
        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
          <select name="requestType" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400">
            <option value="allgemein">Allgemeine Anfrage</option>
            <option value="tour">Individuelle Tour</option>
            <option value="firma">Firmenformat</option>
            <option value="unterkunft">Übernachtung / Wanderrast</option>
          </select>
          <input name="subject" required placeholder="Betreff" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
        </div>
        <textarea name="message" rows={6} required placeholder="Worum geht es? Gruppengröße, Zeitraum, Format oder Ihr Wunschrahmen helfen bei einer schnellen Rückmeldung." className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
        <button type="submit" className="inline-flex w-fit rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white">
          Nachricht senden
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
