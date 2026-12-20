// Shared bits for the admin pages.
import type { Database } from './database.types';

export type Status = Database['public']['Enums']['animal_status'];
export const STATUSES: Status[] = ['draft', 'available', 'reserved', 'fostered', 'adopted', 'deceased'];

/** How each status is shown to volunteers. */
export const STATUS_LABEL: Record<Status, string> = {
  draft: 'Draft',
  available: 'Available',
  reserved: 'Reserved',
  fostered: 'In foster care',
  adopted: 'Adopted 🎉',
  deceased: 'Passed away',
};

export const STATUS_STYLE: Record<Status, string> = {
  draft: 'bg-white text-black/70 ring-1 ring-black/15',
  available: 'bg-green-100 text-green-900',
  reserved: 'bg-amber-100 text-amber-900',
  fostered: 'bg-sky-100 text-sky-900',
  adopted: 'bg-red text-white',
  deceased: 'bg-black/10 text-black/60',
};

/** The tabs of the admin list, and which statuses each one shows. */
export const TABS = {
  site: { label: 'On the site', statuses: ['available', 'reserved', 'fostered'] },
  drafts: { label: 'Drafts', statuses: ['draft'] },
  adopted: { label: 'Adopted', statuses: ['adopted'] },
  other: { label: 'Passed away', statuses: ['deceased'] },
} as const satisfies Record<string, { label: string; statuses: Status[] }>;
export type Tab = keyof typeof TABS;
