import type { ComponentType } from 'react';
import { CampusPass } from './components/CampusPass';
import { Sidebar } from './components/layout/Sidebar';
import { TabBar } from './components/layout/TabBar';
import { ReportDialog } from './components/ReportDialog';
import { Toast } from './components/ui/Toast';
import type { Page } from './hooks/useRoute';
import { AiPage } from './pages/AiPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { ChatsPage } from './pages/ChatsPage';
import { DigestPage } from './pages/DigestPage';
import { EventsPage } from './pages/EventsPage';
import { GpaPage } from './pages/GpaPage';
import { HomePage } from './pages/HomePage';
import { InternshipsPage } from './pages/InternshipsPage';
import { LoginPage } from './pages/LoginPage';
import { LostFoundPage } from './pages/LostFoundPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { MentorsPage } from './pages/MentorsPage';
import { MorePage } from './pages/MorePage';
import { PicksPage } from './pages/PicksPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { useApp } from './state/AppContext';

const PAGES: Record<Page, ComponentType> = {
  home: HomePage,
  announcements: AnnouncementsPage,
  events: EventsPage,
  internships: InternshipsPage,
  mentors: MentorsPage,
  resources: ResourcesPage,
  marketplace: MarketplacePage,
  'lost-found': LostFoundPage,
  projects: ProjectsPage,
  picks: PicksPage,
  gpa: GpaPage,
  ai: AiPage,
  digest: DigestPage,
  chats: ChatsPage,
  more: MorePage,
};

export function App() {
  const { user, page, dialog, toast, closeToast } = useApp();
  const CurrentPage = PAGES[page];

  return (
    <>
      {user ? (
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col"><CurrentPage /></div>
          <TabBar />
          {dialog === 'pass' && <CampusPass />}
          {dialog === 'report' && <ReportDialog />}
        </div>
      ) : (
        <LoginPage />
      )}
      {toast && <Toast key={toast.id} toast={toast} onClose={closeToast} />}
    </>
  );
}
