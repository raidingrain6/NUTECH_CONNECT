import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { IconButton } from './IconButton';

interface DialogProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  /** Shows only the content, for dialogs that draw their own frame. */
  bare?: boolean;
  children: ReactNode;
}

/** Modal window on desktop and a bottom sheet on phones. Escape or a click outside closes it. */
export function Dialog({ title, subtitle, onClose, bare, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
      className={`max-h-[92dvh] w-full overflow-y-auto bg-transparent p-0 text-ink ${
        bare ? 'm-auto max-w-[400px] px-4 sm:px-0' : 'mx-auto mb-0 mt-auto max-w-[520px] sm:my-auto'
      }`}
    >
      {bare ? (
        children
      ) : (
        <div className="flex flex-col gap-5 rounded-t-3xl bg-card p-6 sm:rounded-3xl sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-heading font-bold">{title}</h2>
              {subtitle && <p className="mt-1 text-subtle">{subtitle}</p>}
            </div>
            <IconButton icon={X} label="Close" onClick={onClose} className="bg-sunken text-subtle hover:text-ink" />
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
