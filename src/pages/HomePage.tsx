import { Composer } from '../components/feed/Composer';
import { DepartmentChat } from '../components/feed/DepartmentChat';
import { KeyDates } from '../components/feed/KeyDates';
import { PostCard } from '../components/feed/PostCard';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { greeting } from '../lib/format';
import { useApp, useUser } from '../state/AppContext';

export function HomePage() {
  const { posts, setPosts } = useApp();
  const user = useUser();
  const feed = [...posts].sort((a, b) => b.timestamp - a.timestamp);

  const toggleLike = (id: number) =>
    setPosts((old) => old.map((p) => (p.id === id ? { ...p, isLiked: !p.isLiked, likes: p.likes + (p.isLiked ? -1 : 1) } : p)));

  return (
    <PageLayout
      title={`${greeting()}, ${user.name.split(' ')[0]}`}
      shortTitle="Home"
      subtitle="Every post is checked against official NUTECH records"
      banner={<KeyDates />}
    >
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_356px]">
        <div className="flex min-w-0 flex-col gap-4">
          <Composer />
          {feed.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              isMine={post.authorName === user.name}
              onLike={() => toggleLike(post.id)}
              onDelete={() => setPosts((old) => old.filter((p) => p.id !== post.id))}
            />
          ))}
        </div>
        <aside className="sticky top-7 hidden lg:block">
          <Card className="flex h-[calc(100vh-310px)] max-h-[720px] min-h-[440px] flex-col gap-4">
            <h2 className="text-heading font-bold">Department chat</h2>
            <DepartmentChat />
          </Card>
        </aside>
      </div>
    </PageLayout>
  );
}
