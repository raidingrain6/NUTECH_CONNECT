import { BadgeCheck, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import type { AiMessage } from '../types';
import { FormattedText } from './ui/FormattedText';

function FromMentor({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-on"><Sparkles size={18} /></span>
      <div className="flex min-w-0 max-w-[640px] flex-col gap-2.5 rounded-[18px] rounded-tl border border-line bg-card px-[18px] py-4">{children}</div>
    </div>
  );
}

export function AiBubble({ message }: { message: AiMessage }) {
  if (message.sender === 'USER') {
    return (
      <div className="max-w-[85%] self-end rounded-[18px] rounded-tr bg-primary px-4 py-3 text-primary-on sm:max-w-[520px]">
        <FormattedText text={message.text} />
      </div>
    );
  }
  return (
    <FromMentor>
      <FormattedText text={message.text} />
      {message.official && (
        <p className="flex items-center gap-1.5 text-caption font-semibold text-primary-on-soft"><BadgeCheck size={16} aria-hidden className="shrink-0" />From the built-in campus handbook</p>
      )}
    </FromMentor>
  );
}

export function AiThinking() {
  return (
    <FromMentor>
      <p role="status" className="flex items-center gap-2 text-subtle">
        <span aria-hidden className="flex gap-1.5">
          {[0, 150, 300].map((delay) => <span key={delay} className="h-2 w-2 animate-pulse rounded-full bg-primary" style={{ animationDelay: `${delay}ms` }} />)}
        </span>
        Checking campus records
      </p>
    </FromMentor>
  );
}
