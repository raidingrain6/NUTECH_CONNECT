import { ChevronDown, type LucideIcon } from 'lucide-react';
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

const BOX =
  'w-full rounded-xl border border-line bg-card text-base text-ink placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-body';

function Wrapper({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-semibold">{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="text-caption text-subtle">{hint}</p>}
    </div>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  icon?: LucideIcon;
}

export function Field({ label, hint, icon: Icon, className = '', ...rest }: FieldProps) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} hint={hint}>
      <span className="relative block">
        {Icon && <Icon size={18} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />}
        <input id={id} aria-describedby={hint && `${id}-hint`} className={`${BOX} h-12 pr-3.5 ${Icon ? 'pl-11' : 'pl-3.5'} ${className}`} {...rest} />
      </span>
    </Wrapper>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
}

export function TextArea({ label, hint, className = '', ...rest }: TextAreaProps) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} hint={hint}>
      <textarea id={id} rows={5} aria-describedby={hint && `${id}-hint`} className={`${BOX} resize-y px-3.5 py-3 ${className}`} {...rest} />
    </Wrapper>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

export function Select({ label, className = '', children, ...rest }: SelectProps) {
  const id = useId();
  return (
    <Wrapper id={id} label={label}>
      <span className="relative block">
        <select id={id} className={`${BOX} h-12 appearance-none pl-3.5 pr-10 ${className}`} {...rest}>{children}</select>
        <ChevronDown size={18} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-subtle" />
      </span>
    </Wrapper>
  );
}
