import { ArrowLeft, Moon, Plus, Sun } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useApp, useUser } from '../../state/AppContext';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Dialog } from '../ui/Dialog';
import { IconButton } from '../ui/IconButton';
import { AiModeButton } from './AiModeButton';
import { isTab } from './navigation';

interface PageLayoutProps {
  title: string;
  /** Shorter title for phones. */
  shortTitle?: string;
  subtitle: string;
  /** Extra buttons in the header. */
  actions?: ReactNode;
  /** Full-width content above the columns. */
  banner?: ReactNode;
  /** A form shown beside the page on wide screens, and behind a button on phones. */
  form?: { title: string; action: string; render: (done: () => void) => ReactNode };
  children: ReactNode;
}

export function PageLayout({ title, shortTitle, subtitle, actions, banner, form, children }: PageLayoutProps) {
  const { page, isDark, setIsDark, openDialog } = useApp();
  const user = useUser();
  const [formOpen, setFormOpen] = useState(false);

  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-4 px-5 pb-28 pt-5 lg:gap-6 lg:px-10 lg:pb-10 lg:pt-7">
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {!isTab(page) && (
            <a href="#/more" aria-label="Back to More" className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center lg:hidden">
              <ArrowLeft size={24} aria-hidden />
            </a>
          )}
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight lg:text-title">
              <span className={shortTitle ? 'hidden lg:inline' : ''}>{title}</span>
              {shortTitle && <span className="lg:hidden">{shortTitle}</span>}
            </h1>
            <p className="mt-1 hidden text-subtle lg:block">{subtitle}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {actions}
          {form && <Button size="sm" icon={Plus} className="lg:hidden" onClick={() => setFormOpen(true)}>{form.action}</Button>}
          <span className="hidden lg:contents">
            <AiModeButton />
            <IconButton icon={isDark ? Sun : Moon} label={isDark ? 'Use light theme' : 'Use dark theme'} size={18} onClick={() => setIsDark(!isDark)} className="border border-line bg-card hover:bg-sunken" />
          </span>
          <button type="button" onClick={() => openDialog('pass')} aria-label="Open campus pass" title="Campus pass" className={`rounded-full ${form || actions ? 'hidden lg:block' : ''}`}>
            <Avatar name={user.name} />
          </button>
        </div>
      </header>
      {banner}
      {form ? (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_356px]">
          <div className="flex min-w-0 flex-col gap-4">{children}</div>
          <aside className="hidden lg:block">
            <Card className="flex flex-col gap-4">
              <h2 className="text-heading font-bold">{form.title}</h2>
              {form.render(() => undefined)}
            </Card>
          </aside>
        </div>
      ) : (
        children
      )}
      {form && formOpen && (
        <Dialog title={form.title} onClose={() => setFormOpen(false)}>{form.render(() => setFormOpen(false))}</Dialog>
      )}
    </main>
  );
}
