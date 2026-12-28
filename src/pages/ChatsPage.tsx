import { DepartmentChat } from '../components/feed/DepartmentChat';
import { PageLayout } from '../components/layout/PageLayout';

export function ChatsPage() {
  return (
    <PageLayout title="Department chats" shortTitle="Chats" subtitle="Talk with your classmates">
      <div className="flex h-[calc(100dvh-180px)] flex-col lg:h-[calc(100dvh-150px)]">
        <DepartmentChat />
      </div>
    </PageLayout>
  );
}
