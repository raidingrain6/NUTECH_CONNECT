import { ShieldCheck, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { factCheck } from '../../lib/factCheck';
import { useApp, useUser } from '../../state/AppContext';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

const TAGS = ['#Exams', '#Deadlines', '#Admin'];

export function Composer() {
  const { setPosts, notify } = useApp();
  const user = useUser();
  const [text, setText] = useState('');

  const publish = () => {
    const content = text.trim();
    if (!content) return;
    setPosts((posts) => [
      {
        id: Date.now(),
        authorName: user.name,
        authorRole: user.isUniversityStudent ? `${user.department} Student` : 'Guest Viewer',
        content,
        timestamp: Date.now(),
        likes: 0,
        commentsCount: 0,
      },
      ...posts,
    ]);
    setText('');
    if (factCheck(content).verdict === 'rumour') {
      notify({
        icon: TriangleAlert,
        tone: 'red',
        title: 'Your post was flagged',
        message: 'The Registrar says midterms are not delayed. Classmates will see this note on your post.',
      });
    }
  };

  return (
    <Card>
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          publish();
        }}
      >
        <div className="flex items-start gap-3">
          <Avatar name={user.name} />
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={2}
            aria-label="Write a post"
            placeholder="Share a campus update, exam date or study group"
            className="min-w-0 flex-1 resize-none bg-transparent py-1.5 text-large placeholder:text-subtle focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <div className="flex gap-2">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setText((old) => (old.includes(tag) ? old : `${old.trimEnd()} ${tag}`.trimStart()))}
                className="h-7 rounded-full bg-sunken px-2.5 text-caption font-semibold text-subtle hover:text-ink"
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-caption text-subtle xl:flex">
              <ShieldCheck size={16} aria-hidden />
              Fact-checked when you post
            </span>
            <Button type="submit" size="sm" disabled={!text.trim()} className="!h-10">Post</Button>
          </div>
        </div>
      </form>
    </Card>
  );
}
