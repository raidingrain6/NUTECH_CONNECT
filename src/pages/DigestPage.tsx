import { Clock, Newspaper, RefreshCw, TriangleAlert, Users } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import type { Tone } from '../components/ui/Chip';
import { EmptyState } from '../components/ui/EmptyState';
import { IconTile } from '../components/ui/IconTile';
import { buildDigest, type DigestSection } from '../lib/digest';
import { useApp } from '../state/AppContext';

const LOOK: Record<DigestSection['id'], { icon: typeof Clock; tone: Tone }> = {
  deadlines: { icon: Clock, tone: 'gold' },
  exams: { icon: TriangleAlert, tone: 'red' },
  general: { icon: Users, tone: 'green' },
};

export function DigestPage() {
  const { posts, digest, setDigest } = useApp();
  const create = () => setDigest(buildDigest(posts));

  return (
    <PageLayout title="Daily digest" subtitle="Everything that matters today, from campus posts">
      {!digest ? (
        <EmptyState icon={Newspaper} title="No digest yet today" message="We turn campus posts into a one-minute summary.">
          <Button onClick={create}>Create digest</Button>
        </EmptyState>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Card className="flex flex-col gap-6 lg:p-8">
            <div>
              <h2 className="text-title font-bold tracking-tight lg:text-display">{digest.headline}</h2>
              <p className="mt-2 text-subtle">Made from {digest.postCount} campus {digest.postCount === 1 ? 'post' : 'posts'} and official dates</p>
            </div>
            {digest.sections.map((section) => (
              <section key={section.id} className="flex items-start gap-4 border-t border-line pt-6">
                <IconTile {...LOOK[section.id]} size={44} />
                <div className="flex min-w-0 flex-col gap-1.5">
                  <h3 className="text-heading font-bold">{section.title}</h3>
                  {section.lines.map((line) => <p key={line} className="break-words lg:text-large">{line}</p>)}
                  <p className="text-caption text-subtle">From {section.from}</p>
                </div>
              </section>
            ))}
          </Card>
          <aside className="flex flex-col items-start gap-4 rounded-[20px] bg-brand-green p-6 text-white">
            <Newspaper size={36} aria-hidden className="text-brand-gold" />
            <h2 className="text-heading font-bold">New posts since?</h2>
            <p>Create the digest again to include them.</p>
            <Button variant="white" icon={RefreshCw} className="w-full" onClick={create}>Create new digest</Button>
          </aside>
        </div>
      )}
    </PageLayout>
  );
}
