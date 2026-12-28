import { X, type LucideIcon } from 'lucide-react';
import { useEffect } from 'react';
import type { Tone } from './Chip';
import { IconButton } from './IconButton';
import { IconTile } from './IconTile';

export interface ToastMessage {
  id: number;
  title: string;
  message: string;
  icon: LucideIcon;
  tone: Tone;
  /** Milliseconds before it closes by itself. */
  duration?: number;
}

export function Toast({ toast, onClose }: { toast: ToastMessage; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, toast.duration ?? 6000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-24 z-50 flex items-start gap-3 rounded-2xl border border-line bg-card p-4 shadow-[0_12px_32px_rgba(8,63,52,0.18)] sm:left-1/2 sm:right-auto sm:w-[420px] sm:-translate-x-1/2 lg:bottom-6"
    >
      <IconTile icon={toast.icon} tone={toast.tone} size={40} />
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold">{toast.title}</p>
        <p className="break-words text-subtle">{toast.message}</p>
      </div>
      <IconButton icon={X} label="Close message" size={18} onClick={onClose} className="-mr-2 -mt-2 text-subtle hover:text-ink" />
    </div>
  );
}
