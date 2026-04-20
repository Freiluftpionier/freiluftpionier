import { useState } from 'react';
import { withBase } from '../../lib/utils';

type TourSummary = {
  title: string;
  slug: string;
  excerpt: string;
  region: string;
  difficulty: string;
  duration: string;
  priceFrom: number;
  familySuitable: boolean;
};

interface Props {
  tours: TourSummary[];
}

export default function TourFilterIsland({ tours }: Props) {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('alle');
  const [familyOnly, setFamilyOnly] = useState(false);

  const filteredTours = tours.filter((tour) => {
    const matchesSearch =
      `${tour.title} ${tour.excerpt} ${tour.region}`.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficulty === 'alle' || tour.difficulty === difficulty;
    const matchesFamily = !familyOnly || tour.familySuitable;

    return matchesSearch && matchesDifficulty && matchesFamily;
  });

  return (
    <div className="space-y-6">
      <div className="surface-card grid gap-4 p-5 md:grid-cols-[1.2fr_0.7fr_auto]">
        <input
          type="search"
          placeholder="Touren nach Region, Thema oder Titel durchsuchen"
          className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          className="rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400"
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
        >
          <option value="alle">Alle Schwierigkeiten</option>
          <option value="leicht">Leicht</option>
          <option value="mittel">Mittel</option>
          <option value="anspruchsvoll">Anspruchsvoll</option>
        </select>
        <label className="flex items-center gap-3 rounded-2xl border border-brand-100 px-4 py-3 text-sm text-slate-700">
          <input type="checkbox" checked={familyOnly} onChange={(event) => setFamilyOnly(event.target.checked)} />
          Nur familiengeeignet
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredTours.map((tour) => (
          <article key={tour.slug} className="surface-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">{tour.region}</p>
            <h3 className="mt-4 font-serif text-3xl text-pine">{tour.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">{tour.excerpt}</p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-sm text-slate-600">
              <div>
                <div className="font-semibold text-pine">Profil</div>
                <div>{tour.difficulty}</div>
              </div>
              <div>
                <div className="font-semibold text-pine">Dauer</div>
                <div>{tour.duration}</div>
              </div>
              <div>
                <div className="font-semibold text-pine">ab</div>
                <div>{new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(tour.priceFrom)}</div>
              </div>
            </div>
            <a href={withBase(`/touren/${tour.slug}`)} className="mt-8 inline-flex rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">
              Details ansehen
            </a>
          </article>
        ))}
      </div>

      {filteredTours.length === 0 && (
        <div className="surface-card p-6 text-sm leading-7 text-slate-600">
          Für diese Kombination wurden aktuell keine Touren gefunden.
        </div>
      )}
    </div>
  );
}
