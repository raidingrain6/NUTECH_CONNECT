import { BookOpen, ExternalLink, Link } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { IconTile } from '../components/ui/IconTile';
import { QuickForm } from '../components/ui/QuickForm';
import { safeUrl } from '../lib/format';
import { useApp } from '../state/AppContext';

export function ResourcesPage() {
  const { resources, setResources, notify } = useApp();
  return (
    <PageLayout
      title="Resources"
      subtitle="Notes and slides shared by students, as external links"
      form={{
        title: 'Share a resource',
        action: 'Share',
        render: (done) => (
          <QuickForm
            fields={[
              { name: 'title', label: 'Title', placeholder: 'e.g. Linear Algebra notes' },
              { name: 'link', label: 'Link', placeholder: 'https://', icon: Link },
            ]}
            submit="Add link"
            onSubmit={({ title, link }) => {
              const url = safeUrl(link);
              if (!url) return 'Enter a web link that starts with https://';
              setResources((old) => [{ title, link: url }, ...old]);
              notify({ icon: BookOpen, tone: 'green', title: 'Resource added', message: `${title} is now on the list.` });
              done();
            }}
          />
        ),
      }}
    >
      <Card className="divide-y divide-line !py-1.5">
        {resources.map((resource) => (
          <a key={resource.title + resource.link} href={resource.link} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-4">
            <IconTile icon={BookOpen} />
            <span className="min-w-0 flex-1">
              <span className="block break-words text-base font-bold">{resource.title}</span>
              <span className="block truncate text-caption text-subtle">External link · {new URL(resource.link).hostname}</span>
            </span>
            <span className="flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-line px-3 text-label font-semibold group-hover:bg-sunken">
              <ExternalLink size={16} aria-hidden /><span className="hidden sm:inline">Open</span>
            </span>
          </a>
        ))}
      </Card>
    </PageLayout>
  );
}
