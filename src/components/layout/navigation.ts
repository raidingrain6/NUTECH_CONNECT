import {
  BookOpen, Bookmark, BriefcaseBusiness, Calculator, CalendarDays, House, KeyRound, LayoutGrid, Megaphone, MessageCircle, Newspaper, Rocket,
  ShoppingBag, Sparkles, Users, type LucideIcon,
} from 'lucide-react';
import type { Page } from '../../hooks/useRoute';

export interface NavItem {
  page: Page;
  label: string;
  icon: LucideIcon;
}

export const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Campus',
    items: [
      { page: 'home', label: 'Home', icon: House },
      { page: 'announcements', label: 'Announcements', icon: Megaphone },
      { page: 'events', label: 'Events', icon: CalendarDays },
      { page: 'internships', label: 'Internships & jobs', icon: BriefcaseBusiness },
      { page: 'mentors', label: 'Mentors', icon: Users },
    ],
  },
  {
    title: 'Community',
    items: [
      { page: 'resources', label: 'Resources', icon: BookOpen },
      { page: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
      { page: 'lost-found', label: 'Lost & found', icon: KeyRound },
      { page: 'projects', label: 'Side projects', icon: Rocket },
      { page: 'picks', label: 'Staff picks', icon: Bookmark },
    ],
  },
  {
    title: 'Study tools',
    items: [
      { page: 'gpa', label: 'GPA calculator', icon: Calculator },
      { page: 'ai', label: 'AI mentor', icon: Sparkles },
      { page: 'digest', label: 'Daily digest', icon: Newspaper },
    ],
  },
];

export const TABS: NavItem[] = [
  { page: 'home', label: 'Home', icon: House },
  { page: 'events', label: 'Events', icon: CalendarDays },
  { page: 'ai', label: 'Ask AI', icon: Sparkles },
  { page: 'chats', label: 'Chats', icon: MessageCircle },
  { page: 'more', label: 'More', icon: LayoutGrid },
];

export const isTab = (page: Page) => TABS.some((tab) => tab.page === page);
