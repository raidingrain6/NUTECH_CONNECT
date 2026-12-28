import { ShieldAlert } from 'lucide-react';
import { isTab, NAV_GROUPS } from '../components/layout/navigation';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { IconTile } from '../components/ui/IconTile';
import { useApp } from '../state/AppContext';

/** Phone menu for every page that has no tab of its own. */
export function MorePage() {
  const { openDialog } = useApp();
  return (
    <PageLayout title="More" subtitle="Everything else on campus">
      {NAV_GROUPS.map((group) => (
        <section key={group.title} className="flex flex-col gap-2.5">
          <h2 className="text-base font-bold">{group.title}</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2.5">
            {group.items.filter((item) => !isTab(item.page)).map((item) => (
              <a key={item.page} href={`#/${item.page}`} className="flex min-w-0 flex-col gap-2 rounded-2xl border border-line bg-card px-2 py-3 text-caption font-semibold">
                <IconTile icon={item.icon} size={36} />
                {item.label}
              </a>
            ))}
          </div>
        </section>
      ))}
      <Button variant="danger" icon={ShieldAlert} onClick={() => openDialog('report')}>Report anonymously</Button>
    </PageLayout>
  );
}
