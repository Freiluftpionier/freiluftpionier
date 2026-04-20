import { useState } from 'react';
import { withBase } from '../../lib/utils';

type SearchItem = {
  title: string;
  excerpt: string;
  url: string;
  meta?: string;
  type?: string;
};

interface Props {
  items: SearchItem[];
  placeholder?: string;
}

export default function SearchBarIsland({ items, placeholder = 'Suche...' }: Props) {
  const [search, setSearch] = useState('');

  const filteredItems = items.filter((item) =>
    `${item.title} ${item.excerpt} ${item.meta ?? ''}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="surface-card p-5">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400"
        />
      </div>
      <div className="grid gap-4">
        {filteredItems.map((item) => (
          <a key={item.url} href={withBase(item.url)} className="surface-card block p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
              {item.type ?? item.meta ?? 'Inhalt'}
            </p>
            <h3 className="mt-3 font-serif text-2xl text-pine">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.excerpt}</p>
          </a>
        ))}
        {filteredItems.length === 0 && (
          <div className="surface-card p-5 text-sm leading-7 text-slate-600">Keine passenden Inhalte gefunden.</div>
        )}
      </div>
    </div>
  );
}
