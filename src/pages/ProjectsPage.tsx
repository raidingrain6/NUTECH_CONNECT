import { ExternalLink, Link, Rocket } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Avatar } from '../components/ui/Avatar';
import { Card } from '../components/ui/Card';
import { IconTile } from '../components/ui/IconTile';
import { QuickForm } from '../components/ui/QuickForm';
import { safeUrl } from '../lib/format';
import { useApp, useUser } from '../state/AppContext';

export function ProjectsPage() {
  const { projects, setProjects, notify } = useApp();
  const user = useUser();
  return (
    <PageLayout
      title="Side projects"
      subtitle="See what other students are building"
      form={{
        title: 'Share your project',
        action: 'Share',
        render: (done) => (
          <QuickForm
            fields={[
              { name: 'title', label: 'Project title', placeholder: 'e.g. Timetable maker' },
              { name: 'link', label: 'Link', placeholder: 'https://github.com/', icon: Link },
            ]}
            submit="Share project"
            onSubmit={({ title, link }) => {
              const url = safeUrl(link);
              if (!url) return 'Enter a web link that starts with https://';
              setProjects((old) => [{ id: Date.now(), title, owner: user.name, link: url, summary: 'Shared on the projects board.' }, ...old]);
              notify({ icon: Rocket, tone: 'green', title: 'Project shared', message: `${title} is now on the board.` });
              done();
            }}
          />
        ),
      }}
    >
      {projects.map((project) => (
        <Card key={project.id} className="flex flex-wrap items-start gap-4">
          <IconTile icon={Rocket} tone="blue" size={56} />
          <div className="flex min-w-[180px] flex-1 flex-col gap-2">
            <h2 className="break-words text-heading font-bold">{project.title}</h2>
            <p>{project.summary}</p>
            <p className="flex items-center gap-2 text-caption text-subtle"><Avatar name={project.owner} size={24} />{project.owner}</p>
          </div>
          <a href={project.link} target="_blank" rel="noreferrer" className="flex h-9 items-center gap-1.5 rounded-[10px] border border-line px-3.5 text-label font-semibold hover:bg-sunken">
            <ExternalLink size={16} aria-hidden /> View project
          </a>
        </Card>
      ))}
    </PageLayout>
  );
}
