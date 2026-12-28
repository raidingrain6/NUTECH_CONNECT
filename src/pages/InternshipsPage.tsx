import { Briefcase, Calendar, Check, Clock, CodeXml, Heart, Shield, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip, type Tone } from '../components/ui/Chip';
import { IconTile } from '../components/ui/IconTile';
import { QuickForm } from '../components/ui/QuickForm';
import { Segmented } from '../components/ui/Segmented';
import { STAGES } from '../data/internships';
import { shortDate } from '../lib/format';
import { useApp } from '../state/AppContext';
import type { Internship, Stage } from '../types';

const COMPANY: Record<string, { icon: LucideIcon; tone: Tone }> = {
  DevForge: { icon: CodeXml, tone: 'blue' },
  SecureStack: { icon: Shield, tone: 'red' },
};

function OpeningCard({ item, onLike, onApply }: { item: Internship; onLike: () => void; onApply: () => void }) {
  const { icon, tone } = COMPANY[item.company] ?? { icon: Briefcase, tone: 'green' as Tone };
  const opening = item.opening!;
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <IconTile icon={icon} tone={tone} />
        <div className="min-w-[160px] flex-1">
          <h3 className="text-heading font-bold">{item.role}</h3>
          <p className="text-subtle">{item.company} · {opening.kind}</p>
        </div>
        <Chip tone="gold" icon={Clock}>Apply by {item.deadline}</Chip>
      </div>
      <p>{opening.summary}</p>
      <div className="flex items-center justify-between">
        <button type="button" aria-pressed={!!opening.isLiked} onClick={onLike} className={`-m-2 flex items-center gap-1.5 rounded-lg p-2 font-semibold hover:text-primary ${opening.isLiked ? 'text-primary' : 'text-subtle'}`}>
          <Heart size={18} fill={opening.isLiked ? 'currentColor' : 'none'} aria-hidden />
          {opening.likes} likes
        </button>
        {item.stage === 'Saved' ? <Button onClick={onApply}>Apply</Button> : <Button variant="soft" icon={Check} disabled className="!opacity-100">{item.stage}</Button>}
      </div>
    </Card>
  );
}

function Tracker({ items, onMove }: { items: Internship[]; onMove: (id: number, stage: Stage) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {STAGES.map((stage) => {
        const inStage = items.filter((item) => item.stage === stage);
        return (
          <section key={stage} aria-label={stage} className="flex flex-col gap-2.5 rounded-2xl bg-sunken p-3.5 xl:min-h-[172px]">
            <h3 className="flex justify-between text-base font-bold">{stage}<span className="text-caption font-semibold text-subtle">{inStage.length}</span></h3>
            {inStage.length === 0 && <p className="text-caption text-subtle">Nothing here yet</p>}
            {inStage.map((item) => (
              <div key={item.id} className="rounded-xl border border-line bg-card p-3.5">
                <p className="font-semibold">{item.role}</p>
                <p className="mt-1 text-caption text-subtle">{item.company}</p>
                <p className="mt-1 text-caption text-subtle">Due {item.deadline}</p>
                <select
                  aria-label={`Move ${item.role} at ${item.company}`}
                  value={item.stage}
                  onChange={(event) => onMove(item.id, event.target.value as Stage)}
                  className="mt-2.5 h-9 w-full rounded-lg border border-line bg-card px-2 text-caption font-semibold"
                >
                  {STAGES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}

export function InternshipsPage() {
  const { internships, setInternships, notify } = useApp();
  const [view, setView] = useState<'openings' | 'tracker'>('openings');
  const update = (id: number, change: (item: Internship) => Internship) =>
    setInternships((old) => old.map((item) => (item.id === id ? change(item) : item)));
  const move = (id: number, stage: Stage) => update(id, (item) => ({ ...item, stage }));

  return (
    <PageLayout
      title="Internships & jobs"
      shortTitle="Internships"
      subtitle="Find openings, apply, and follow each application"
      form={{
        title: 'Track an internship',
        action: 'Track',
        render: (done) => (
          <QuickForm
            fields={[
              { name: 'company', label: 'Company', placeholder: 'e.g. DevForge' },
              { name: 'role', label: 'Role', placeholder: 'e.g. Frontend Intern' },
              { name: 'deadline', label: 'Deadline (optional)', type: 'date', icon: Calendar, optional: true },
            ]}
            submit="Add to tracker"
            onSubmit={({ company, role, deadline }) => {
              setInternships((old) => [{ id: Date.now(), company, role, deadline: deadline ? shortDate(deadline) : 'not set', stage: 'Saved' }, ...old]);
              notify({ icon: Briefcase, tone: 'green', title: 'Added to your tracker', message: `${role} at ${company} is under Saved.` });
              setView('tracker');
              done();
            }}
          />
        ),
      }}
    >
      <div className="lg:hidden">
        <Segmented label="View" options={[{ value: 'openings', label: 'Openings' }, { value: 'tracker', label: 'My tracker' }]} value={view} onChange={setView} />
      </div>
      <section className={`flex-col gap-4 lg:flex ${view === 'openings' ? 'flex' : 'hidden'}`}>
        <h2 className="hidden text-heading font-bold lg:block">Openings</h2>
        {internships.filter((item) => item.opening).map((item) => (
          <OpeningCard
            key={item.id}
            item={item}
            onApply={() => {
              move(item.id, 'Applied');
              notify({ icon: Check, tone: 'green', title: 'Marked as applied', message: `Follow ${item.role} in My applications.` });
            }}
            onLike={() =>
              update(item.id, (old) => ({
                ...old,
                opening: { ...old.opening!, isLiked: !old.opening!.isLiked, likes: old.opening!.likes + (old.opening!.isLiked ? -1 : 1) },
              }))
            }
          />
        ))}
      </section>
      <section className={`flex-col gap-4 lg:mt-2 lg:flex ${view === 'tracker' ? 'flex' : 'hidden'}`}>
        <h2 className="hidden text-heading font-bold lg:block">My applications</h2>
        <Tracker items={internships} onMove={move} />
      </section>
    </PageLayout>
  );
}
