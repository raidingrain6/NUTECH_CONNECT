import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';

interface OtpFormProps {
  email: string;
  code: string;
  onBack: () => void;
  onVerified: () => void;
}

export function OtpForm({ email, code, onBack, onVerified }: OtpFormProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  return (
    <>
      <button type="button" onClick={onBack} className="flex items-center gap-2 self-start font-semibold text-primary">
        <ArrowLeft size={18} aria-hidden /> Back
      </button>
      <div>
        <h2 className="text-title font-bold tracking-tight">Check your email</h2>
        <p className="mt-2 text-subtle">Enter the 6-digit code we sent to <b className="break-words font-semibold text-ink">{email}</b></p>
      </div>
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (value === code) onVerified();
          else setError('That code is not right. Check the 6 digits and try again.');
        }}
      >
        {/* One real input under six drawn boxes, so paste and autofill work. */}
        <div className="group relative">
          <input
            value={value}
            onChange={(e) => { setValue(e.target.value.replace(/\D/g, '').slice(0, 6)); setError(''); }}
            aria-label="6-digit code" aria-invalid={!!error} inputMode="numeric" autoComplete="one-time-code" autoFocus
            className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
          />
          <div aria-hidden className="grid grid-cols-6 gap-2 sm:gap-2.5">
            {Array.from({ length: 6 }, (_, i) => (
              <span
                key={i}
                className={`flex h-14 items-center justify-center rounded-[14px] border text-[26px] font-bold sm:h-16 ${
                  error ? 'border-rumour' : 'border-line'
                } ${i === Math.min(value.length, 5) ? 'group-focus-within:border-primary group-focus-within:ring-1 group-focus-within:ring-primary' : ''}`}
              >
                {value[i]}
              </span>
            ))}
          </div>
        </div>
        {error && <p role="alert" className="-mt-3 text-caption font-semibold text-rumour">{error}</p>}
        <Button type="submit" size="lg" disabled={value.length < 6}>Confirm and log in</Button>
      </form>
      <p className="rounded-xl bg-deadline-soft px-3.5 py-3 text-caption text-deadline">
        Demo version: no email is sent. Your code is <b className="font-bold">{code}</b>
      </p>
    </>
  );
}
