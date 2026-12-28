import { SendHorizontal } from 'lucide-react';
import { useState } from 'react';
import { IconButton } from './IconButton';

export function MessageInput({ placeholder, disabled, onSend }: { placeholder: string; disabled?: boolean; onSend: (text: string) => void }) {
  const [text, setText] = useState('');
  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim() || disabled) return;
        onSend(text.trim());
        setText('');
      }}
    >
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-label={placeholder}
        placeholder={placeholder}
        className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-card px-3.5 text-base text-ink placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-body"
      />
      <IconButton type="submit" icon={SendHorizontal} label="Send" disabled={disabled || !text.trim()} className="!h-12 !w-12 bg-primary text-primary-on" />
    </form>
  );
}
