import type { LucideIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from './Button';
import { Field, TextArea } from './Field';

export interface QuickField {
  name: string;
  label: string;
  placeholder?: string;
  hint?: string;
  icon?: LucideIcon;
  type?: 'text' | 'number' | 'date' | 'textarea';
  optional?: boolean;
}

interface QuickFormProps {
  fields: QuickField[];
  submit: string;
  /** Return a message to keep the form open and show what to fix. */
  onSubmit: (values: Record<string, string>) => string | void;
  children?: ReactNode;
}

/** The short "add something" form shared by the campus and community pages. */
export function QuickForm({ fields, submit, onSubmit, children }: QuickFormProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState('');

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const trimmed = Object.fromEntries(fields.map((f) => [f.name, (values[f.name] ?? '').trim()]));
        const missing = fields.find((f) => !f.optional && !trimmed[f.name]);
        const problem = missing ? `Fill in "${missing.label}" first.` : onSubmit(trimmed);
        setError(problem || '');
        if (!problem) setValues({});
      }}
    >
      {children}
      {fields.map(({ name, optional, type = 'text', icon, ...field }) => {
        const shared = { ...field, required: !optional, value: values[name] ?? '' };
        const set = (value: string) => setValues((old) => ({ ...old, [name]: value }));
        return type === 'textarea' ? (
          <TextArea key={name} {...shared} onChange={(e) => set(e.target.value)} />
        ) : (
          <Field key={name} {...shared} icon={icon} type={type} min={type === 'number' ? 1 : undefined} onChange={(e) => set(e.target.value)} />
        );
      })}
      {error && <p role="alert" className="text-caption font-semibold text-rumour">{error}</p>}
      <Button type="submit">{submit}</Button>
    </form>
  );
}
