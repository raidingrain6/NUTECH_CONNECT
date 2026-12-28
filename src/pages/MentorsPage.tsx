import { Check, Clock, MessageCircle, Sparkles, UserSearch } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { QuickForm } from '../components/ui/QuickForm';
import { MENTOR_STEPS } from '../data/mentors';
import { useApp } from '../state/AppContext';
import type { MentorRequest } from '../types';

function MentorCard({ request, onMessage, onAskAi }: { request: MentorRequest; onMessage: () => void; onAskAi: () => void }) {
  const step = MENTOR_STEPS.indexOf(request.status);
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="break-words text-heading font-bold">{request.topic}</h2>
          <p className="text-subtle">You asked for: {request.preferredMentor}</p>
        </div>
        <Chip tone={step > 0 ? 'green' : 'gold'} icon={step > 0 ? Check : Clock}>{request.status}</Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-[14px] bg-canvas p-3.5">
        {request.mentor ? (
          <div className="flex min-w-[200px] flex-1 items-center gap-3">
            <Avatar name={request.mentor.name} size={48} />
            <div className="min-w-0">
              <h3 className="text-base font-bold">{request.mentor.name}</h3>
              <p className="text-subtle">{request.mentor.expertise}</p>
            </div>
          </div>
        ) : (
          <p className="flex min-w-[200px] flex-1 items-center gap-2 text-subtle"><UserSearch size={20} aria-hidden /> We are looking for a mentor for you.</p>
        )}
        <div className="flex flex-1 flex-wrap gap-2.5 sm:flex-none">
          {request.mentor && <Button icon={MessageCircle} className="flex-1" onClick={onMessage}>Message</Button>}
          <Button variant="outline" icon={Sparkles} className="flex-1" onClick={onAskAi}>Ask AI</Button>
        </div>
      </div>
      <ol className="flex gap-2">
        {MENTOR_STEPS.map((name, index) => (
          <li key={name} aria-current={index === step ? 'step' : undefined} className={`flex-1 text-caption ${index <= step ? 'font-semibold' : 'text-subtle'}`}>
            <span aria-hidden className={`mb-1.5 block h-1.5 rounded-full ${index <= step ? 'bg-primary' : 'bg-sunken'}`} />
            {name}
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function MentorsPage() {
  const { mentors, setMentors, notify, navigate } = useApp();
  return (
    <PageLayout
      title="Mentors"
      subtitle="Ask a senior or faculty member, then talk privately"
      form={{
        title: 'Request a mentor',
        action: 'Request',
        render: (done) => (
          <QuickForm
            fields={[
              { name: 'topic', label: 'What do you need help with?', placeholder: 'e.g. Exam planning' },
              { name: 'preferred', label: 'Preferred mentor (optional)', placeholder: 'Any available mentor', hint: 'A senior student or a faculty advisor', optional: true },
            ]}
            submit="Send request"
            onSubmit={({ topic, preferred }) => {
              setMentors((old) => [{ id: Date.now(), topic, preferredMentor: preferred || 'Any available mentor', status: 'Requested' }, ...old]);
              notify({ icon: Check, tone: 'green', title: 'Request sent', message: `You asked for help with ${topic}.` });
              done();
            }}
          />
        ),
      }}
    >
      {mentors.map((request) => (
        <MentorCard
          key={request.id}
          request={request}
          onAskAi={() => navigate('ai')}
          onMessage={() => {
            setMentors((old) => old.map((m) => (m.id === request.id ? { ...m, status: 'In progress' } : m)));
            notify({ icon: MessageCircle, tone: 'blue', title: `Private thread with ${request.mentor?.name}`, message: 'Private messages are a demo for now. Your request is marked as in progress.' });
          }}
        />
      ))}
    </PageLayout>
  );
}
