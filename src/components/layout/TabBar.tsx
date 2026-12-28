import { useApp } from '../../state/AppContext';
import { isTab, TABS } from './navigation';

export function TabBar() {
  const { page } = useApp();
  const active = isTab(page) ? page : 'more';

  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-card px-2.5 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 lg:hidden">
      {TABS.map(({ page: target, label, icon: Icon }) => (
        <a
          key={target}
          href={`#/${target}`}
          aria-current={target === active ? 'page' : undefined}
          className={`flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-xs ${
            target === active ? 'font-bold text-primary' : 'font-medium text-subtle'
          }`}
        >
          <Icon size={22} aria-hidden />
          {label}
        </a>
      ))}
    </nav>
  );
}
