import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export const TONES = {
  green: 'bg-primary-soft text-primary-on-soft',
  red: 'bg-rumour-soft text-rumour',
  gold: 'bg-deadline-soft text-deadline',
  blue: 'bg-official-soft text-official',
  neutral: 'bg-sunken text-subtle',
};

export type Tone = keyof typeof TONES;

export function Chip({ tone = 'neutral', icon: Icon, children }: { tone?: Tone; icon?: LucideIcon; children: ReactNode }) {
  return (
    <span className={`inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-caption font-semibold ${TONES[tone]}`}>
      {Icon && <Icon size={14} strokeWidth={2.4} aria-hidden />}
      {children}
    </span>
  );
}
