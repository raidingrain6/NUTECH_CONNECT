import { ChevronDown, ChevronUp, Clock, MapPin } from 'lucide-react';
import { useState } from 'react';
import { EventArt } from '../components/art/EventArt';
import { PageLayout } from '../components/layout/PageLayout';
import { Segmented } from '../components/ui/Segmented';
import { DEMO_EVENTS } from '../data/events';
import { useApp } from '../state/AppContext';
import type { CampusEvent, Rsvp } from '../types';

const RSVPS = (['Going', 'Maybe', 'Interested', 'Skip'] as const).map((value) => ({ value, label: value }));

function EventCard({ event, rsvp, onRsvp }: { event: CampusEvent; rsvp: Rsvp | null; onRsvp: (rsvp: Rsvp) => void }) {
  const [open, setOpen] = useState(false);
  const taken = event.attendees + (rsvp === 'Going' ? 1 : 0);
  const Chevron = open ? ChevronUp : ChevronDown;

  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-card">
      <EventArt name={event.art} />
      <div className="flex flex-col gap-4 p-[22px]">
        <div>
          <h2 className="text-heading font-bold">{event.title}</h2>
          <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-subtle">
            <span className="flex items-center gap-1.5"><Clock size={16} aria-hidden />{event.date}, {event.time}</span>
            <span className="flex items-center gap-1.5"><MapPin size={16} aria-hidden />{event.location}</span>
          </p>
        </div>
        <p>{event.summary}{open && ` ${event.details}`}</p>
        <div className="flex flex-col gap-2">
          <p className="flex justify-between text-caption">
            <b className="font-semibold">{taken} of {event.seats} seats taken</b>
            <span className="text-subtle">{event.seats - taken} left</span>
          </p>
          <div aria-hidden className="h-2.5 overflow-hidden rounded-full bg-sunken">
            <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${(taken / event.seats) * 100}%` }} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-label font-semibold">Your RSVP</p>
          <Segmented label={`RSVP for ${event.title}`} options={RSVPS} value={rsvp} onChange={onRsvp} />
        </div>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex items-center gap-1.5 self-start py-1 font-semibold text-primary">
          {open ? 'Show less' : 'Show details'} <Chevron size={18} aria-hidden />
        </button>
      </div>
    </article>
  );
}

export function EventsPage() {
  const { rsvps, setRsvps } = useApp();
  return (
    <PageLayout title="Events" subtitle="RSVP to campus events and keep track of your plans">
      <div className="grid items-start gap-6 md:grid-cols-2">
        {DEMO_EVENTS.map((event) => (
          <EventCard key={event.id} event={event} rsvp={rsvps[event.id] ?? null} onRsvp={(rsvp) => setRsvps((old) => ({ ...old, [event.id]: rsvp }))} />
        ))}
      </div>
    </PageLayout>
  );
}
