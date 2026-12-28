export interface Post {
  id: number;
  authorName: string;
  authorRole: string;
  content: string;
  timestamp: number;
  likes: number;
  commentsCount: number;
  isLiked?: boolean;
}

export interface Course {
  id: number;
  semester: number;
  courseName: string;
  creditHours: number;
  grade: string;
  gradePoints: number;
}

export interface AiMessage {
  id: number;
  sender: 'USER' | 'AI';
  text: string;
  timestamp: number;
  /** True when the answer comes from the built-in campus database. */
  official?: boolean;
}

export interface ChatMessage {
  id: number;
  sender: string;
  text: string;
  timestamp: number;
}

export interface UserProfile {
  email: string;
  name: string;
  isUniversityStudent: boolean;
  batch: string;
  department: string;
  rollNumber: string;
  authType: 'Email' | 'Email_OTP' | 'Google' | 'ID_QR';
}

export type Rsvp = 'Going' | 'Maybe' | 'Interested' | 'Skip';

export interface CampusEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  seats: number;
  /** Seats taken by other students. */
  attendees: number;
  summary: string;
  details: string;
  art: 'career' | 'hackathon';
}

export type Stage = 'Saved' | 'Applied' | 'Interview' | 'Offer';

export interface Internship {
  id: number;
  company: string;
  role: string;
  deadline: string;
  stage: Stage;
  /** Set for openings on the public board, missing for ones a student tracks. */
  opening?: { kind: 'Internship' | 'Job'; summary: string; likes: number; isLiked?: boolean };
}

export type MentorStatus = 'Requested' | 'Matched' | 'In progress';

export interface MentorRequest {
  id: number;
  topic: string;
  preferredMentor: string;
  status: MentorStatus;
  mentor?: { name: string; expertise: string };
}

export interface Announcement {
  id: number;
  author: string;
  source: string;
  body: string;
}

export interface Resource {
  title: string;
  link: string;
}

export type ItemArtName = 'books' | 'coat' | 'key' | 'calculator';

export interface Listing {
  id: number;
  title: string;
  seller: string;
  pricePKR: number;
  description: string;
  art?: ItemArtName;
}

export interface LostFoundItem {
  id: number;
  title: string;
  type: 'Lost' | 'Found';
  location: string;
  description: string;
  art?: ItemArtName;
}

export interface Project {
  id: number;
  title: string;
  owner: string;
  link: string;
  summary: string;
}

export interface Pick {
  id: number;
  title: string;
  category: string;
  notes: string;
}
