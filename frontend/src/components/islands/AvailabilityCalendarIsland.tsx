import { useState } from 'react';
import type { FormEvent } from 'react';
import { withBase } from '../../lib/utils';

type Unit = {
  id: string;
  slug: string;
  title: string;
  description: string;
  pricing_info: string;
};

type Rule = {
  id: string;
  accommodation_unit_id: string;
  blocked_from: string;
  blocked_to: string;
  rule_type: string;
  note?: string | null;
};

interface Props {
  units: Unit[];
  rules: Rule[];
}

type SubmissionState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
};

function startOfDay(value: Date) {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}

export default function AvailabilityCalendarIsland({ units, rules }: Props) {
  const [selectedUnitId, setSelectedUnitId] = useState(units[0]?.id ?? '');
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ status: 'idle' });

  const selectedUnit = units.find((unit) => unit.id === selectedUnitId) ?? units[0];
  const selectedRules = rules.filter((rule) => rule.accommodation_unit_id === selectedUnitId);

  const first = startOfDay(new Date());
  const days = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(first);
    date.setDate(first.getDate() + index);
    const blocked = selectedRules.some((rule) => {
      const from = new Date(rule.blocked_from);
      const to = new Date(rule.blocked_to);
      return startOfDay(date) >= startOfDay(from) && startOfDay(date) <= startOfDay(to);
    });

    return {
      iso: date.toISOString().slice(0, 10),
      label: new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' }).format(date),
      blocked,
    };
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState({ status: 'loading' });

    const formData = new FormData(event.currentTarget);
    const payload = {
      accommodationUnitId: selectedUnitId,
      customerName: String(formData.get('customerName') ?? ''),
      customerEmail: String(formData.get('customerEmail') ?? ''),
      customerPhone: String(formData.get('customerPhone') ?? ''),
      participantsCount: Number(formData.get('participantsCount') ?? 1),
      dateFrom: String(formData.get('dateFrom') ?? ''),
      dateTo: String(formData.get('dateTo') ?? ''),
      notes: String(formData.get('notes') ?? ''),
      privacyAccepted: formData.get('privacyAccepted') === 'on',
    };

    const response = await fetch(withBase('/api/bookings/accommodation'), {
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
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="surface-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          {units.map((unit) => (
            <button
              key={unit.id}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                selectedUnitId === unit.id ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'
              }`}
              onClick={() => setSelectedUnitId(unit.id)}
            >
              {unit.title}
            </button>
          ))}
        </div>

        {selectedUnit && (
          <>
            <h2 className="mt-6 font-serif text-3xl text-pine">{selectedUnit.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{selectedUnit.description}</p>
            <p className="mt-3 text-sm font-medium text-brand-700">{selectedUnit.pricing_info}</p>
          </>
        )}

        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {days.map((day) => (
            <div
              key={day.iso}
              className={`rounded-2xl border px-3 py-4 text-center text-xs ${
                day.blocked ? 'border-sand-200 bg-sand-50 text-sand-800' : 'border-brand-100 bg-brand-50/50 text-brand-800'
              }`}
            >
              {day.label}
            </div>
          ))}
        </div>

        {selectedRules.length > 0 && (
          <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-600">
            {selectedRules.map((rule) => (
              <li key={rule.id}>
                {rule.blocked_from} bis {rule.blocked_to}
                {rule.note ? ` – ${rule.note}` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="surface-card p-6 sm:p-8">
        <h2 className="font-serif text-3xl text-pine">Zeitraum anfragen</h2>
        <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <input name="customerName" required placeholder="Name" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
            <input name="customerEmail" type="email" required placeholder="E-Mail" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input name="customerPhone" placeholder="Telefon" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
            <input name="participantsCount" type="number" min={1} max={12} defaultValue={2} className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input name="dateFrom" type="date" required className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
            <input name="dateTo" type="date" required className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
          </div>
          <textarea name="notes" rows={4} placeholder="Format, Anlass oder besondere Hinweise" className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400" />
          <label className="flex items-start gap-3 rounded-2xl border border-brand-100 px-4 py-3 text-sm leading-6 text-slate-700">
            <input name="privacyAccepted" type="checkbox" required className="mt-1" />
            Ich akzeptiere die Verarbeitung meiner Angaben gemäß Datenschutzerklärung.
          </label>
          <button type="submit" className="inline-flex w-fit rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white">
            Anfrage senden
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
    </div>
  );
}
