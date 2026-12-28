import { useCallback, useEffect, useState } from 'react';

export const PAGES = [
  'home', 'announcements', 'events', 'internships', 'mentors',
  'resources', 'marketplace', 'lost-found', 'projects', 'picks',
  'gpa', 'ai', 'digest', 'chats', 'more',
] as const;

export type Page = (typeof PAGES)[number];

function readHash(): Page {
  const name = window.location.hash.replace(/^#\/?/, '');
  return PAGES.find((page) => page === name) ?? 'home';
}

/** Keeps the current page in the URL, so back, refresh and shared links work. */
export function useRoute() {
  const [page, setPage] = useState<Page>(readHash);

  useEffect(() => {
    const onChange = () => {
      setPage(readHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((next: Page) => {
    window.location.hash = `/${next}`;
  }, []);

  return [page, navigate] as const;
}
