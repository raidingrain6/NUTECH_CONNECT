import { Megaphone, Radio } from 'lucide-react';
import { TaggedText } from '../components/feed/TaggedText';
import { PageLayout } from '../components/layout/PageLayout';
import { Avatar } from '../components/ui/Avatar';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { QuickForm } from '../components/ui/QuickForm';
import { useApp, useUser } from '../state/AppContext';

export function AnnouncementsPage() {
  const { announcements, setAnnouncements, notify } = useApp();
  const user = useUser();

  return (
    <PageLayout
      title="Announcements"
      shortTitle="Notices"
      subtitle="Official university updates from staff and the registrar"
      form={{
        title: 'Post an update',
        action: 'Post',
        render: (done) => (
          <QuickForm
            fields={[{ name: 'body', label: 'Notice', type: 'textarea', placeholder: 'Write an update or notice', hint: 'Your name and department appear on the notice.' }]}
            submit="Post announcement"
            onSubmit={({ body }) => {
              setAnnouncements((old) => [{ id: Date.now(), author: user.name, source: user.isUniversityStudent ? user.department : 'Guest', body }, ...old]);
              notify({ icon: Megaphone, tone: 'green', title: 'Announcement posted', message: 'It is now at the top of the list.' });
              done();
            }}
          />
        ),
      }}
    >
      {announcements.map((item) => (
        <Card key={item.id} className="flex flex-col gap-3 lg:p-6">
          <div className="flex items-center gap-3">
            <Avatar name={item.author} />
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-base font-bold">{item.author}</h2>
              <p className="text-caption text-subtle">{item.source}</p>
            </div>
            <Chip tone="green" icon={Radio}>Live</Chip>
          </div>
          <div className="text-large"><TaggedText text={item.body} /></div>
        </Card>
      ))}
    </PageLayout>
  );
}
