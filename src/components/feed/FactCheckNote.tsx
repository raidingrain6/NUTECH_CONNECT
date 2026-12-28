import { BadgeCheck, CircleCheck, TriangleAlert } from 'lucide-react';
import type { FactCheck } from '../../lib/factCheck';
import { TONES } from '../ui/Chip';

const LOOK = {
  rumour: { icon: TriangleAlert, title: 'Rumour, not confirmed', tone: TONES.red },
  verified: { icon: BadgeCheck, title: 'Verified', tone: TONES.green },
  neutral: { icon: CircleCheck, title: 'No conflict found', tone: TONES.neutral },
};

export function FactCheckNote({ check }: { check: FactCheck }) {
  const { icon: Icon, title, tone } = LOOK[check.verdict];
  return (
    <div className={`flex items-start gap-2.5 rounded-xl px-3.5 py-3 ${tone}`}>
      <Icon size={18} strokeWidth={2.2} className="mt-0.5 shrink-0" aria-hidden />
      <div>
        <p className="font-semibold">{title}</p>
        <p className={`text-caption ${check.verdict === 'neutral' ? '' : 'text-ink'}`}>{check.text} Source: {check.source}</p>
      </div>
    </div>
  );
}
