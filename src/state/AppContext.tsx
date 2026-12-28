import { DoorOpen, PartyPopper } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import type { ToastMessage } from '../components/ui/Toast';
import { DEMO_CHATS } from '../data/chats';
import { DEMO_ANNOUNCEMENTS, DEMO_LISTINGS, DEMO_LOST_FOUND, DEMO_PICKS, DEMO_PROJECTS, DEMO_RESOURCES } from '../data/community';
import { DEMO_INTERNSHIPS } from '../data/internships';
import { DEMO_MENTORS } from '../data/mentors';
import { DEMO_POSTS } from '../data/posts';
import { usePersistentState } from '../hooks/usePersistentState';
import { useRoute, type Page } from '../hooks/useRoute';
import { askMentor } from '../lib/aiMentor';
import type { Digest } from '../lib/digest';
import type {
  AiMessage, Announcement, ChatMessage, Course, Internship, Listing, LostFoundItem, MentorRequest, Pick, Post, Project, Resource, Rsvp, UserProfile,
} from '../types';

type Setter<T> = Dispatch<SetStateAction<T>>;

export type DialogName = 'pass' | 'report';

interface AppState {
  page: Page;
  navigate: (page: Page) => void;
  user: UserProfile | null;
  login: (profile: UserProfile, welcome?: string) => void;
  logout: () => void;
  isDark: boolean;
  setIsDark: Setter<boolean>;
  isOffline: boolean;
  setIsOffline: Setter<boolean>;
  dialog: DialogName | null;
  openDialog: (dialog: DialogName) => void;
  closeDialog: () => void;
  toast: ToastMessage | null;
  notify: (toast: Omit<ToastMessage, 'id'>) => void;
  closeToast: () => void;
  posts: Post[];
  setPosts: Setter<Post[]>;
  chats: Record<string, ChatMessage[]>;
  setChats: Setter<Record<string, ChatMessage[]>>;
  announcements: Announcement[];
  setAnnouncements: Setter<Announcement[]>;
  rsvps: Record<number, Rsvp>;
  setRsvps: Setter<Record<number, Rsvp>>;
  internships: Internship[];
  setInternships: Setter<Internship[]>;
  mentors: MentorRequest[];
  setMentors: Setter<MentorRequest[]>;
  resources: Resource[];
  setResources: Setter<Resource[]>;
  listings: Listing[];
  setListings: Setter<Listing[]>;
  lostFound: LostFoundItem[];
  setLostFound: Setter<LostFoundItem[]>;
  projects: Project[];
  setProjects: Setter<Project[]>;
  picks: Pick[];
  setPicks: Setter<Pick[]>;
  reports: string[];
  setReports: Setter<string[]>;
  courses: Course[];
  setCourses: Setter<Course[]>;
  digest: Digest | null;
  setDigest: Setter<Digest | null>;
  aiMessages: AiMessage[];
  aiThinking: boolean;
  askAi: (question: string) => Promise<void>;
  clearAi: () => void;
}

const AppContext = createContext<AppState | null>(null);

const greetingMessage = (): AiMessage => ({
  id: Date.now(),
  sender: 'AI',
  text: 'Hello! Ask me about campus rules, schedules, transport routes and academic policies.',
  timestamp: Date.now(),
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, navigate] = useRoute();
  const [user, setUser] = usePersistentState<UserProfile | null>('currentUser', null);
  const [isDark, setIsDark] = usePersistentState('isDarkTheme', false);
  const [isOffline, setIsOffline] = usePersistentState('isOfflineMode', true);
  const [posts, setPosts] = usePersistentState<Post[]>('posts', DEMO_POSTS);
  const [chats, setChats] = usePersistentState('classChatMessages', DEMO_CHATS);
  const [courses, setCourses] = usePersistentState<Course[]>('courses', []);
  const [aiMessages, setAiMessages] = usePersistentState<AiMessage[]>('chatHistory', [greetingMessage()]);
  const [announcements, setAnnouncements] = usePersistentState('announcements', DEMO_ANNOUNCEMENTS);
  const [rsvps, setRsvps] = usePersistentState<Record<number, Rsvp>>('rsvps', {});
  const [internships, setInternships] = usePersistentState('internships', DEMO_INTERNSHIPS);
  const [mentors, setMentors] = usePersistentState('mentors', DEMO_MENTORS);
  const [resources, setResources] = usePersistentState('resources', DEMO_RESOURCES);
  const [listings, setListings] = usePersistentState('listings', DEMO_LISTINGS);
  const [lostFound, setLostFound] = usePersistentState('lostFound', DEMO_LOST_FOUND);
  const [projects, setProjects] = usePersistentState('projects', DEMO_PROJECTS);
  const [picks, setPicks] = usePersistentState('picks', DEMO_PICKS);
  const [reports, setReports] = usePersistentState<string[]>('anonymousReports', []);
  const [digest, setDigest] = useState<Digest | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [dialog, setDialog] = useState<DialogName | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const notify = useCallback((next: Omit<ToastMessage, 'id'>) => setToast({ ...next, id: Date.now() }), []);
  const closeToast = useCallback(() => setToast(null), []);

  const value = useMemo<AppState>(() => ({
    page, navigate, user,
    login(profile, welcome) {
      setUser(profile);
      notify({ icon: PartyPopper, tone: 'green', title: `Welcome, ${profile.name.split(' ')[0]}`, message: welcome ?? 'You are logged in to NUTECH Connect.' });
    },
    logout() {
      setUser(null);
      setDialog(null);
      setDigest(null);
      navigate('home');
      notify({ icon: DoorOpen, tone: 'neutral', title: 'Logged out', message: 'Your session has ended.' });
    },
    isDark, setIsDark, isOffline, setIsOffline,
    dialog, openDialog: setDialog, closeDialog: () => setDialog(null),
    toast, notify, closeToast,
    posts, setPosts, chats, setChats, courses, setCourses, announcements, setAnnouncements, rsvps, setRsvps,
    internships, setInternships, mentors, setMentors, resources, setResources, listings, setListings,
    lostFound, setLostFound, projects, setProjects, picks, setPicks, reports, setReports, digest, setDigest,
    aiMessages, aiThinking,
    async askAi(question) {
      if (!question.trim() || aiThinking) return;
      const history: AiMessage[] = [...aiMessages, { id: Date.now(), sender: 'USER', text: question.trim(), timestamp: Date.now() }];
      setAiMessages(history);
      setAiThinking(true);
      const answer = await askMentor(history, isOffline);
      setAiMessages((old) => [...old, { ...answer, id: Date.now() + 1, sender: 'AI', timestamp: Date.now() }]);
      setAiThinking(false);
    },
    clearAi: () => setAiMessages([greetingMessage()]),
  }), [
    page, navigate, user, setUser, isDark, setIsDark, isOffline, setIsOffline, dialog, toast, notify, closeToast, posts, setPosts, chats, setChats,
    courses, setCourses, announcements, setAnnouncements, rsvps, setRsvps, internships, setInternships, mentors, setMentors, resources,
    setResources, listings, setListings, lostFound, setLostFound, projects, setProjects, picks, setPicks, reports, setReports, digest,
    aiMessages, setAiMessages, aiThinking,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const app = useContext(AppContext);
  if (!app) throw new Error('useApp must be used inside AppProvider');
  return app;
}

/** For pages that are shown only after login. */
export function useUser() {
  const { user } = useApp();
  if (!user) throw new Error('useUser needs a logged-in user');
  return user;
}
