import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from './Card';
import { IconTile } from './IconTile';

export function EmptyState({ icon, title, message, children }: { icon: LucideIcon; title: string; message: string; children?: ReactNode }) {
  return (
    <Card className="flex flex-col items-center gap-3 px-6 py-8 text-center">
      <IconTile icon={icon} size={56} />
      <h2 className="text-heading font-bold">{title}</h2>
      <p className="max-w-sm text-subtle">{message}</p>
      {children}
    </Card>
  );
}
