import type { Post } from '../types';

export const DEMO_POSTS: Post[] = [
  {
    id: 1,
    authorName: "Haris Ali",
    authorRole: "Student (Semester 4)",
    content: "Hey guys, I heard from some group that midterms are delayed to next Tuesday. Is this true or can someone confirm? #Exams",
    timestamp: Date.now() - 30 * 60 * 1000,
    likes: 4,
    commentsCount: 2
  },
  {
    id: 2,
    authorName: "Zainab Shah",
    authorRole: "Student (Semester 2)",
    content: "Selling my semester 3 Operating Systems and Data Structures textbook. In pristine condition. Asking for Rs. 800. DM me if interested in purchasing!",
    timestamp: Date.now() - 120 * 60 * 1000,
    likes: 2,
    commentsCount: 1
  },
  {
    id: 3,
    authorName: "Admin Office",
    authorRole: "Registrar Department",
    content: "Fee submission deadline for the Spring Semester closes Wednesday, July 15 at 4:00 PM. Please clear your dues immediately to avoid late submission penalties. #Admin #Deadlines",
    timestamp: Date.now() - 240 * 60 * 1000,
    likes: 15,
    commentsCount: 0
  },
  {
    id: 4,
    authorName: "Muhammad Usman",
    authorRole: "Student (Semester 3)",
    content: "Found a room key with a red lanyard in the cafeteria ground floor near the main counter. I have handed it over to the Student Affairs Desk in Academic Block A. #Admin",
    timestamp: Date.now() - 400 * 60 * 1000,
    likes: 6,
    commentsCount: 3
  },
  {
    id: 5,
    authorName: "Amna Batool",
    authorRole: "Student (Semester 1)",
    content: "Starting a study group for programming fundamentals final prep. We will meet on Friday at 2 PM in the library. Let me know if you want to join!",
    timestamp: Date.now() - 600 * 60 * 1000,
    likes: 8,
    commentsCount: 5
  }
];
