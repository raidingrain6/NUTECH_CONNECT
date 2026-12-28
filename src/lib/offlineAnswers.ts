/** Answers from the built-in campus handbook. Works without internet. */
export function answerOffline(question: string): string {
  const input = question.toLowerCase();

  if (input.includes("scholarship") || input.includes("cgpa") || input.includes("gpa")) {
    return `- **Scholarship Eligibility**: CGPA **>= 3.5** is strictly required for the **NUTECH Merit Scholarship**.`;
  }
  if (input.includes("midterm") || input.includes("mid term") || /\bmids?\b/.test(input)) {
    return `- **Midterm Exams**: Scheduled for **July 14, 2026**. There is NO official delay, and rumors of delays are false.`;
  }
  if (input.includes("final")) {
    return `- **Final Exams**: Scheduled from **August 18, 2026 to August 28, 2026**. Minimum 75% attendance is required to sit in final exams.`;
  }
  if (input.includes("fee") || input.includes("deadline") || input.includes("dues") || input.includes("submission") || input.includes("fine")) {
    return `- **Fee Submission Deadline**: Closes on **Wednesday, July 15, 2026 at 4:00 PM**. No extension is planned. Clear dues immediately to avoid late fines.`;
  }
  if (input.includes("attendance") || input.includes("policy") || input.includes("debar") || input.includes("75") || input.includes("percent")) {
    return `- **Attendance Policy**: Minimum **75% attendance** is strictly required to sit in final exams. Less than 75% results in automatic debarment. No exceptions.`;
  }
  if (input.includes("makeup") || input.includes("lab") || input.includes("cs-202") || input.includes("cs 202")) {
    return `- **CS-202 Makeup Lab**: Scheduled for **Thursday, July 16, 2026 from 11:00 AM to 1:00 PM** in **Lab 3, NUSIT Building**.`;
  }
  if (input.includes("summer") || input.includes("registration")) {
    return `- **Summer Course Registration**: The registration window closes on **July 20, 2026**.`;
  }
  if (input.includes("transport") || input.includes("bus") || input.includes("route") || input.includes("g-11") || input.includes("schedule")) {
    return `- **Transport Services**: Route 1 departs at **7:15 AM** from **G-11 Markaz** to Campus daily.`;
  }
  if (input.includes("lost") || input.includes("found") || input.includes("key")) {
    return `- **Lost and Found Desk**: Located in **Room 102, Ground Floor, Academic Block A**.`;
  }
  if (/\b(hello|hi|hey|salam|assalam)\b/.test(input)) {
    return `Hello! I am your offline AI mentor. Ask me any questions about NUTECH schedules, deadlines, transport, or policies!`;
  }
  
  return `Based on NUTECH's official campus handbook, I can assist you with details regarding:
- **Midterm & Final Exams** (Dates & Delay clarifications)
- **Attendance Requirements** (75% minimum threshold)
- **Fee submission deadlines** (July 15th, 4:00 PM)
- **CS-202 Makeup Labs** (Thursday 11 AM, Lab 3)
- **Transport Routes** (Route 1 G-11 Markaz)
- **Merit Scholarships** (requires >= 3.5 CGPA)
- **Lost & Found desk** (Room 102, Academic Block A)`;
}
