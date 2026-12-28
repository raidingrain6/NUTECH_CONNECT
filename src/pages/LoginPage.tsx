import { useCallback, useState } from 'react';
import { BrandPanel } from '../components/auth/BrandPanel';
import { IdScanner } from '../components/auth/IdScanner';
import { LoginForm } from '../components/auth/LoginForm';
import { OtpForm } from '../components/auth/OtpForm';
import { createOtp, parseNutechEmail } from '../lib/auth';
import { useApp } from '../state/AppContext';
import type { UserProfile } from '../types';

export function LoginPage() {
  const { login } = useApp();
  const [pending, setPending] = useState<{ email: string; name: string; code: string } | null>(null);
  const [scanning, setScanning] = useState(false);

  const onProfile = useCallback(
    (profile: UserProfile) => login(profile, `Logged in from your ID card as ${profile.name}.`),
    [login],
  );

  const onVerified = () => {
    const profile = pending && parseNutechEmail(pending.email);
    if (profile) login({ ...profile, name: pending.name || profile.name, authType: 'Email_OTP' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-brand-deep lg:flex-row">
      <BrandPanel />
      <main className="-mt-7 flex flex-1 justify-center rounded-t-[28px] bg-card px-6 py-7 lg:mt-0 lg:items-center lg:rounded-none">
        <div className="flex w-full max-w-[420px] flex-col gap-5 lg:gap-6">
          {pending ? (
            <OtpForm email={pending.email} code={pending.code} onBack={() => setPending(null)} onVerified={onVerified} />
          ) : (
            <LoginForm onSendCode={(email, name) => setPending({ email, name, code: createOtp() })} onScan={() => setScanning(true)} />
          )}
        </div>
      </main>
      {scanning && <IdScanner onClose={() => setScanning(false)} onProfile={onProfile} />}
    </div>
  );
}
