import { ArrowUpRight, Eraser } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { AiBubble, AiThinking } from '../components/AiBubble';
import { useAiMode } from '../components/layout/AiModeButton';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MessageInput } from '../components/ui/MessageInput';
import { Segmented } from '../components/ui/Segmented';
import { COMMON_QUESTIONS } from '../data/questions';
import { useApp } from '../state/AppContext';

const ENGINES = [{ value: 'offline', label: 'Offline' }, { value: 'live', label: 'Live' }] as const;

export function AiPage() {
  const { aiMessages, aiThinking, askAi, clearAi, isOffline } = useApp();
  const setMode = useAiMode();
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [aiMessages, aiThinking]);

  const engine = (
    <Segmented label="AI engine" options={ENGINES} value={isOffline ? 'offline' : 'live'} onChange={(mode) => setMode(mode === 'offline')} />
  );

  return (
    <PageLayout
      title="AI mentor"
      subtitle="Answers on exams, fees, attendance, transport and scholarships"
      actions={<Button variant="outline" size="sm" icon={Eraser} disabled={aiThinking} className="lg:!h-10" onClick={clearAi}>Clear chat</Button>}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="flex h-[calc(100dvh-180px)] min-w-0 flex-col gap-3 lg:h-[calc(100dvh-152px)]">
          <div className="lg:hidden">{engine}</div>
          <div ref={list} role="log" aria-label="Conversation" className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto">
            {aiMessages.map((message) => <AiBubble key={message.id} message={message} />)}
            {aiThinking && <AiThinking />}
          </div>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 lg:hidden">
            {COMMON_QUESTIONS.map((question) => (
              <button key={question} type="button" disabled={aiThinking} onClick={() => askAi(question)} className="h-9 shrink-0 rounded-full bg-primary-soft px-3 text-caption font-semibold text-primary-on-soft disabled:opacity-50">{question}</button>
            ))}
          </div>
          <MessageInput placeholder="Ask about midterms, fees or scholarships" disabled={aiThinking} onSend={askAi} />
        </div>
        <aside className="hidden flex-col gap-4 lg:flex">
          <Card className="flex flex-col gap-3">
            <h2 className="text-heading font-bold">Common questions</h2>
            {COMMON_QUESTIONS.map((question) => (
              <button key={question} type="button" disabled={aiThinking} onClick={() => askAi(question)} className="flex min-h-11 items-center justify-between gap-2 rounded-[10px] bg-canvas px-3 py-1.5 text-left enabled:hover:bg-sunken disabled:opacity-60">
                {question}<ArrowUpRight size={16} aria-hidden className="shrink-0 text-subtle" />
              </button>
            ))}
          </Card>
          <Card className="flex flex-col gap-3">
            <h2 className="text-heading font-bold">AI engine</h2>
            {engine}
            <p className="text-caption text-subtle">Offline is free, unlimited and works without internet. Live uses Gemini and needs an API key.</p>
          </Card>
        </aside>
      </div>
    </PageLayout>
  );
}
