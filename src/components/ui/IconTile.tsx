import type { LucideIcon } from 'lucide-react';
import { TONES, type Tone } from './Chip';

export function IconTile({ icon: Icon, tone = 'green', size = 48 }: { icon: LucideIcon; tone?: Tone; size?: number }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-xl ${TONES[tone]}`} style={{ width: size, height: size }}>
      <Icon size={Math.round(size * 0.46)} aria-hidden />
    </span>
  );
}
