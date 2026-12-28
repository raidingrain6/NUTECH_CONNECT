import { Bookmark, LayoutTemplate, PenTool, Quote, type LucideIcon } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { IconTile } from '../components/ui/IconTile';
import { QuickForm } from '../components/ui/QuickForm';
import { useApp } from '../state/AppContext';

const ICONS: Record<string, LucideIcon> = { Zotero: Quote, 'Notion templates': LayoutTemplate, 'Figma Dev Mode': PenTool };

export function PicksPage() {
  const { picks, setPicks, notify } = useApp();
  return (
    <PageLayout
      title="Staff picks"
      subtitle="Tools and study methods the staff recommend"
      form={{
        title: 'Suggest a pick',
        action: 'Suggest',
        render: (done) => (
          <QuickForm
            fields={[
              { name: 'title', label: 'Tool or method', placeholder: 'e.g. Anki' },
              { name: 'notes', label: 'Why is it useful? (optional)', placeholder: 'A short note', optional: true },
            ]}
            submit="Add pick"
            onSubmit={({ title, notes }) => {
              setPicks((old) => [{ id: Date.now(), title, category: 'Community pick', notes: notes || 'Recommended by the community.' }, ...old]);
              notify({ icon: Bookmark, tone: 'green', title: 'Pick added', message: `${title} is now on the list.` });
              done();
            }}
          />
        ),
      }}
    >
      <Card className="divide-y divide-line !py-1.5">
        {picks.map((pick) => (
          <div key={pick.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4">
            <IconTile icon={ICONS[pick.title] ?? Bookmark} tone="gold" />
            <div className="min-w-[180px] flex-1">
              <h2 className="break-words text-base font-bold">{pick.title}</h2>
              <p className="text-subtle">{pick.notes}</p>
            </div>
            <Chip>{pick.category}</Chip>
          </div>
        ))}
      </Card>
    </PageLayout>
  );
}
