/** NUTECH syllabus template, by semester. */
export const SYLLABUS: Record<number, { name: string; credits: number }[]> = {
  1: [
    { name: "Introduction to ICT", credits: 3 },
    { name: "Programming Fundamentals", credits: 4 },
    { name: "Calculus & Analytical Geometry", credits: 3 },
    { name: "Applied Physics", credits: 3 },
    { name: "English Composition", credits: 3 }
  ],
  2: [
    { name: "Object Oriented Programming", credits: 4 },
    { name: "Digital Logic Design", credits: 4 },
    { name: "Discrete Structures", credits: 3 },
    { name: "Communication Skills", credits: 3 },
    { name: "Islamic Studies", credits: 2 }
  ],
  3: [
    { name: "Data Structures & Algorithms", credits: 4 },
    { name: "Computer Organization & Assembly Language", credits: 4 },
    { name: "Linear Algebra", credits: 3 },
    { name: "Professional Practices", credits: 3 },
    { name: "Pakistan Studies", credits: 2 }
  ],
  4: [
    { name: "Database Systems", credits: 4 },
    { name: "Operating Systems", credits: 4 },
    { name: "Software Engineering", credits: 3 },
    { name: "Probability & Statistics", credits: 3 },
    { name: "Technical & Business Writing", credits: 3 }
  ]
};

export const SEMESTERS = [1, 2, 3, 4];
