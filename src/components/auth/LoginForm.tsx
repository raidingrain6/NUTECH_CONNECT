import { ExternalLink, Mail, ScanLine, User } from 'lucide-react';
import { useState } from 'react';
import { guestProfile, parseNutechEmail } from '../../lib/auth';
import { useApp } from '../../state/AppContext';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';

interface LoginFormProps {
  onSendCode: (email: string, name: string) => void;
  onScan: () => void;
}

export function LoginForm({ onSendCode, onScan }: LoginFormProps) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  return (
    <>
      <div>
        <h2 className="text-title font-bold tracking-tight">Log in</h2>
        <p className="mt-2 text-subtle">Use your NUTECH student email. We send a 6-digit code, so there is no password to remember.</p>
      </div>
      <form
        noValidate
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          const profile = parseNutechEmail(email);
          if (profile) onSendCode(profile.email, name.trim());
          else setError('Use your NUTECH email, for example f25609038@nutech.edu.pk');
        }}
      >
        <Field
          label="Student email" type="email" icon={Mail} autoComplete="email" placeholder="f25609038@nutech.edu.pk"
          value={email} aria-invalid={!!error} onChange={(e) => { setEmail(e.target.value); setError(''); }}
        />
        {error && <p role="alert" className="-mt-2 text-caption font-semibold text-rumour">{error}</p>}
        <Field label="Your name (optional)" icon={User} autoComplete="name" placeholder="e.g. Ali Shahnawaz" value={name} onChange={(e) => setName(e.target.value)} />
        <Button type="submit" size="lg">Send code</Button>
      </form>
      <div className="flex items-center gap-3 text-caption text-subtle">
        <span className="h-px flex-1 bg-line" />or<span className="h-px flex-1 bg-line" />
      </div>
      <div className="flex flex-col gap-2.5">
        <Button variant="soft" size="lg" icon={ScanLine} onClick={onScan}>Scan your student ID card</Button>
        <div className="flex gap-2.5">
          <Button variant="outline" className="flex-1" onClick={() => login(guestProfile('Google'), 'Google sign-in is a demo for now, so you are browsing as a guest.')}>Google sign-in</Button>
          <Button variant="outline" className="flex-1" onClick={() => login(guestProfile('Email'), 'You are browsing as a guest. Student chats stay locked.')}>Browse as guest</Button>
        </div>
      </div>
      <a href="https://www.linkedin.com/in/ali-shahnawaz-0470ab3a3/" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 text-caption text-subtle hover:text-ink">
        Connect with the developer on LinkedIn <ExternalLink size={14} aria-hidden />
      </a>
    </>
  );
}
