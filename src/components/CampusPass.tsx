import { BadgeCheck, Eye, LogOut, Moon, Sun, X } from 'lucide-react';
import { useApp, useUser } from '../state/AppContext';
import { PassCode } from './PassCode';
import { Avatar } from './ui/Avatar';
import { Button } from './ui/Button';
import { Dialog } from './ui/Dialog';
import { IconButton } from './ui/IconButton';
import { Logo } from './ui/Logo';

const LOGIN = { Email: 'Guest', Email_OTP: 'Email code', Google: 'Google demo', ID_QR: 'ID card' };

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-caption text-[#B9D6CB]">{label}</dt>
      <dd className="break-words font-semibold">{value}</dd>
    </div>
  );
}

export function CampusPass() {
  const { closeDialog, logout, isDark, setIsDark } = useApp();
  const user = useUser();
  const student = user.isUniversityStudent;

  return (
    <Dialog title="Campus pass" bare onClose={closeDialog}>
      <div className="overflow-hidden rounded-3xl bg-brand-green text-white">
        <div className="flex flex-col gap-5 p-6">
          <div className="flex items-center justify-between gap-3">
            <Logo />
            <IconButton icon={X} label="Close" onClick={closeDialog} className="bg-white text-brand-deep" />
          </div>
          <div className="flex items-center gap-4">
            <Avatar name={user.name} size={64} />
            <div className="min-w-0">
              <h2 className="break-words text-heading font-bold">{user.name}</h2>
              <p className="mt-1 flex items-center gap-1.5">
                {student ? <BadgeCheck size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
                {student ? 'Verified student' : 'Guest viewer'}
              </p>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4">
            {student && <Fact label="Batch" value={user.batch.replace('Batch ', '') || 'Not on card'} />}
            {student && <Fact label="Roll number" value={user.rollNumber} />}
            <Fact label="Login" value={LOGIN[user.authType]} />
            {student && <div className="col-span-3"><Fact label="Department" value={user.department} /></div>}
            {student && <div className="col-span-3"><Fact label="Student email" value={user.email} /></div>}
          </dl>
        </div>
        {student && (
          <div className="flex flex-col items-center gap-3 bg-white p-6 text-[#54645D]">
            <PassCode id={user.rollNumber} />
            <p className="text-caption">Demo pass. The code changes every 60 seconds.</p>
          </div>
        )}
      </div>
      <div className="mt-3 flex gap-2.5 lg:hidden">
        <Button variant="outline" icon={isDark ? Sun : Moon} className="flex-1" onClick={() => setIsDark(!isDark)}>{isDark ? 'Light theme' : 'Dark theme'}</Button>
        <Button variant="danger" icon={LogOut} className="flex-1" onClick={logout}>Log out</Button>
      </div>
    </Dialog>
  );
}
