import type { ChatMessage } from '../types';

export const DEPARTMENTS = [
  { name: 'Cyber Security', short: 'Cyber' },
  { name: 'Computer Science', short: 'CS' },
  { name: 'Software Engineering', short: 'SE' },
];

export const DEMO_CHATS: Record<string, ChatMessage[]> = {
  "Cyber Security": [
    { id: 1, sender: "Ali Raza", text: "Hey guys, has anyone completed the cryptography lab submission?", timestamp: Date.now() - 3600000 },
    { id: 2, sender: "Sarah Amin", text: "Yes! It was simple. Just use the AES-256 script sir shared.", timestamp: Date.now() - 1800000 },
    { id: 3, sender: "Hamza Khan", text: "Do we have to submit the report today or is it extended?", timestamp: Date.now() - 600000 }
  ],
  "Computer Science": [
    { id: 1, sender: "Bilal Shah", text: "Is anyone studying for the discrete structures quiz tomorrow?", timestamp: Date.now() - 4200000 },
    { id: 2, sender: "Dua Fatima", text: "Yes, doing the past papers from NUTECH vault. Super helpful!", timestamp: Date.now() - 2200000 },
    { id: 3, sender: "Asad Ahmed", text: "Could someone explain recursion tree method in complexity analysis?", timestamp: Date.now() - 800000 }
  ],
  "Software Engineering": [
    { id: 1, sender: "Waqas Ali", text: "Our software requirements engineering project pitch is scheduled on Wednesday.", timestamp: Date.now() - 5000000 },
    { id: 2, sender: "Minahil Jan", text: "Awesome! Our team is already prepared with the SRS document.", timestamp: Date.now() - 3000000 },
    { id: 3, sender: "Zubair Ahmed", text: "Does anyone have the standard template for the SRS document?", timestamp: Date.now() - 1200000 }
  ]
};
