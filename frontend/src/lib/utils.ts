import clsx, { type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function withBase(path: string) {
  if (!path.startsWith('/')) {
    return path;
  }

  const base = import.meta.env.BASE_URL ?? '/';

  if (base === '/' || path === base || path.startsWith(`${base}`)) {
    return path;
  }

  return `${base.replace(/\/$/, '')}${path}`;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(dateInput: string | Date, options?: Intl.DateTimeFormatOptions) {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  return new Intl.DateTimeFormat('de-DE', {
    dateStyle: 'medium',
    ...options,
  }).format(date);
}

export function formatDateTime(dateInput: string | Date) {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  return new Intl.DateTimeFormat('de-DE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function toSentenceList(values: string[]) {
  return new Intl.ListFormat('de-DE', {
    style: 'long',
    type: 'conjunction',
  }).format(values);
}
