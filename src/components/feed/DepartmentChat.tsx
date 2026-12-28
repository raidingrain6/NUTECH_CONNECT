import { Lock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DEPARTMENTS } from '../../data/chats';
import { clockTime } from '../../lib/format';
import { useApp, useUser } from '../../state/AppContext';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { MessageInput } from '../ui/MessageInput';
import { Segmented } from '../ui/Segmented';

export function DepartmentChat() {
  const { chats, setChats, logout } = useApp();
  const user = useUser();
  const [department, setDepartment] = useState(
    DEPARTMENTS.some((d) => d.name === user.department) ? user.department : DEPARTMENTS[0].name,
  );
  const messages = chats[department] ?? [];
  const list = useRef<HTMLDivElement>(null);

  // Scroll only the message list, never the page around it.
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [department, messages.length]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <Segmented label="Department" options={DEPARTMENTS.map((d) => ({ value: d.name, label: d.short }))} value={department} onChange={setDepartment} />
      <div ref={list} role="log" aria-label={`${department} chat`} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
        {messages.map((message) =>
          message.sender === user.name ? (
            <div key={message.id} className="flex flex-col items-end gap-1 self-end">
              <p className="max-w-[270px] break-words rounded-[14px] rounded-tr bg-primary px-3 py-2.5 text-primary-on">{message.text}</p>
              <span className="text-caption text-subtle">{clockTime(message.timestamp)}</span>
            </div>
          ) : (
            <div key={message.id} className="flex items-start gap-2.5">
              <Avatar name={message.sender} size={32} />
              <div className="min-w-0 flex-1">
                <p className="mb-1 text-caption"><b className="mr-2 font-semibold">{message.sender}</b><span className="text-subtle">{clockTime(message.timestamp)}</span></p>
                <p className="w-fit max-w-full break-words rounded-[14px] rounded-tl bg-sunken px-3 py-2.5">{message.text}</p>
              </div>
            </div>
          ),
        )}
      </div>
      {user.isUniversityStudent ? (
        <MessageInput
          placeholder={`Message ${department}`}
          onSend={(text) =>
            setChats((old) => ({
              ...old,
              [department]: [...(old[department] ?? []), { id: Date.now(), sender: user.name, text, timestamp: Date.now() }],
            }))
          }
        />
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl bg-sunken p-4 text-center">
          <Lock size={22} aria-hidden />
          <p>Only students can send messages. Log in with your NUTECH email to join.</p>
          <Button size="sm" onClick={logout}>Log in as a student</Button>
        </div>
      )}
    </div>
  );
}
