import type { Announcement, Listing, LostFoundItem, Pick, Project, Resource } from '../types';

export const DEMO_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    author: 'Admin Office',
    source: 'Registrar Department',
    body: 'Fee submission deadline for the Spring Semester closes Wednesday, July 15 at 4:00 PM. Please clear your dues immediately to avoid late submission penalties. #Admin #Deadlines',
  },
];

export const DEMO_RESOURCES: Resource[] = [
  { title: 'Programming Fundamentals Slides', link: 'https://example.com/nutech-programming-fundamentals' },
  { title: 'Data Structures Notes Pack', link: 'https://example.com/nutech-data-structures-notes' },
  { title: 'Software Engineering Lab Rubric', link: 'https://example.com/nutech-se-rubric' },
];

export const DEMO_LISTINGS: Listing[] = [
  { id: 1, title: 'Operating Systems textbook', seller: 'Zainab Shah', pricePKR: 800, description: 'Clean copy, semester 3 edition.', art: 'books' },
  { id: 2, title: 'Lab coat and toolkit', seller: 'Ali Raza', pricePKR: 1200, description: 'Good condition for engineering labs.', art: 'coat' },
];

export const DEMO_LOST_FOUND: LostFoundItem[] = [
  { id: 1, title: 'Red lanyard room key', type: 'Found', location: 'Cafeteria Ground Floor', description: 'Handed to Student Affairs Desk.', art: 'key' },
  { id: 2, title: 'Blue calculator', type: 'Lost', location: 'Block B stairwell', description: 'Owner can verify by label.', art: 'calculator' },
];

export const DEMO_PROJECTS: Project[] = [
  { id: 1, title: 'Attendance dashboard', owner: 'Muhammad Usman', link: 'https://github.com/example/attendance-dashboard', summary: 'A lightweight student attendance tracker.' },
  { id: 2, title: 'Campus helper bot', owner: 'Amna Batool', link: 'https://github.com/example/campus-helper-bot', summary: 'Discord bot for campus notices and study groups.' },
];

export const DEMO_PICKS: Pick[] = [
  { id: 1, title: 'Zotero', category: 'Research workflow', notes: 'Use it for citations and paper organization.' },
  { id: 2, title: 'Notion templates', category: 'Study method', notes: 'Weekly review and assignment tracker.' },
  { id: 3, title: 'Figma Dev Mode', category: 'Project work', notes: 'Helpful for UI handoff and component review.' },
];
