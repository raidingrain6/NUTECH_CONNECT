import { MapPin, PackageCheck } from 'lucide-react';
import { useState } from 'react';
import { ItemArt } from '../components/art/ItemArt';
import { PageLayout } from '../components/layout/PageLayout';
import { Chip } from '../components/ui/Chip';
import { QuickForm } from '../components/ui/QuickForm';
import { Segmented } from '../components/ui/Segmented';
import { LOST_FOUND_DESK } from '../data/campus';
import { useApp } from '../state/AppContext';
import type { LostFoundItem } from '../types';

function ReportItemForm({ done }: { done: () => void }) {
  const { setLostFound, notify } = useApp();
  const [type, setType] = useState<LostFoundItem['type']>('Found');
  return (
    <QuickForm
      fields={[
        { name: 'title', label: 'Item', placeholder: 'e.g. Black water bottle' },
        { name: 'location', label: 'Where? (optional)', placeholder: 'e.g. Library, first floor', icon: MapPin, optional: true },
      ]}
      submit="Submit report"
      onSubmit={({ title, location }) => {
        const description = type === 'Found' ? 'Reported as found by a student.' : 'The owner is looking for this item.';
        setLostFound((old) => [{ id: Date.now(), title, type, location: location || 'Campus', description }, ...old]);
        notify({ icon: PackageCheck, tone: 'green', title: 'Report added', message: `${title} is listed as ${type.toLowerCase()}.` });
        done();
      }}
    >
      <Segmented label="Report type" options={[{ value: 'Found', label: 'I found it' }, { value: 'Lost', label: 'I lost it' }]} value={type} onChange={setType} />
    </QuickForm>
  );
}

export function LostFoundPage() {
  const { lostFound } = useApp();
  return (
    <PageLayout
      title="Lost & found"
      subtitle="Report a missing item or hand one back"
      banner={
        <p className="flex items-center gap-3.5 rounded-2xl bg-deadline-soft px-5 py-3.5 text-deadline">
          <MapPin size={22} aria-hidden className="shrink-0" />
          <span><b>Lost and Found desk:</b> {LOST_FOUND_DESK}</span>
        </p>
      }
      form={{ title: 'Report an item', action: 'Report', render: (done) => <ReportItemForm done={done} /> }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {lostFound.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border border-line bg-card">
            <ItemArt name={item.art} />
            <div className="flex flex-col gap-2.5 p-[18px]">
              <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 break-words text-base font-bold">{item.title}</h2>
                <Chip tone={item.type === 'Found' ? 'green' : 'red'}>{item.type}</Chip>
              </div>
              <p>{item.description}</p>
              <p className="flex items-center gap-2 text-caption text-subtle"><MapPin size={16} aria-hidden />{item.location}</p>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
