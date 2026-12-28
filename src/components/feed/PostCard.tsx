import { MessageSquare, ThumbsUp, Trash2 } from 'lucide-react';
import { factCheck } from '../../lib/factCheck';
import { timeAgo } from '../../lib/format';
import type { Post } from '../../types';
import { Avatar } from '../ui/Avatar';
import { Card } from '../ui/Card';
import { Chip } from '../ui/Chip';
import { IconButton } from '../ui/IconButton';
import { FactCheckNote } from './FactCheckNote';
import { TaggedText } from './TaggedText';

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function PostCard({ post, isMine, onLike, onDelete }: { post: Post; isMine: boolean; onLike: () => void; onDelete: () => void }) {
  const isOfficial = /registrar/i.test(post.authorRole);
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Avatar name={post.authorName} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-base font-bold">{post.authorName}</h3>
            {isOfficial && <Chip tone="blue">Official</Chip>}
          </div>
          <p className="text-caption text-subtle">{post.authorRole.replace(/^Student \((.*)\)$/, '$1')} · {timeAgo(post.timestamp)}</p>
        </div>
        {isMine && <IconButton icon={Trash2} label="Delete post" size={18} onClick={onDelete} className="text-subtle hover:bg-rumour-soft hover:text-rumour" />}
      </div>
      <TaggedText text={post.content} />
      <FactCheckNote check={factCheck(post.content)} />
      <div className="flex items-center gap-5 text-caption font-semibold text-subtle">
        <button type="button" aria-pressed={!!post.isLiked} onClick={onLike} className={`-m-2 flex items-center gap-1.5 rounded-lg p-2 hover:text-primary ${post.isLiked ? 'text-primary' : ''}`}>
          <ThumbsUp size={17} aria-hidden />
          {count(post.likes, 'like')}
        </button>
        <span className="flex items-center gap-1.5">
          <MessageSquare size={17} aria-hidden />
          {count(post.commentsCount, 'comment')}
        </span>
      </div>
    </Card>
  );
}
