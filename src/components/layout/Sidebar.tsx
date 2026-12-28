import { LogOut, ShieldAlert } from 'lucide-react';
import { useApp } from '../../state/AppContext';
import { Logo } from '../ui/Logo';
import { NAV_GROUPS } from './navigation';

const ROW = 'flex h-10 w-full shrink-0 items-center gap-3 rounded-[10px] px-3 text-left transition-colors focus-visible:outline-brand-gold';
const IDLE = 'font-medium text-nav-text hover:bg-nav-active';

export function Sidebar() {
  const { page, logout, openDialog } = useApp();
  // Department chat sits on Home on wide screens.
  const active = page === 'chats' ? 'home' : page;

  return (
    <nav aria-label="Main" className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col gap-0.5 overflow-y-auto bg-nav px-3.5 pb-5 pt-6 lg:flex">
      <div className="px-3 pb-1"><Logo /></div>
      {NAV_GROUPS.map((group) => (
        <div key={group.title} className="flex flex-col gap-0.5">
          <p className="px-3 pb-1.5 pt-4 text-caption font-medium text-nav-label">{group.title}</p>
          {group.items.map(({ page: target, label, icon: Icon }) => (
            <a
              key={target}
              href={`#/${target}`}
              aria-current={target === active ? 'page' : undefined}
              className={`${ROW} ${target === active ? 'bg-nav-active font-bold text-white' : IDLE}`}
            >
              <Icon size={19} aria-hidden />
              {label}
            </a>
          ))}
        </div>
      ))}
      <div className="min-h-6 flex-1" />
      <button type="button" onClick={() => openDialog('report')} className={`${ROW} ${IDLE}`}>
        <ShieldAlert size={19} aria-hidden />
        Report anonymously
      </button>
      <button type="button" onClick={logout} className={`${ROW} ${IDLE}`}>
        <LogOut size={19} aria-hidden />
        Log out
      </button>
    </nav>
  );
}
