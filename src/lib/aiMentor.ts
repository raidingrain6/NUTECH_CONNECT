import { OFFICIAL_NUTECH_DATABASE } from '../data/campus';
import type { AiMessage } from '../types';
import { answerOffline } from './offlineAnswers';

const SYSTEM_PROMPT = `You are NUTECH Connect AI Mentor. Answer the student's question concisely and kindly.
Always base your answers on this official database, and use short bullet points where they help:
${OFFICIAL_NUTECH_DATABASE}
If a question is unrelated to the university or the database does not cover it, say so and guide the student back to campus topics.`;

function getApiKey(): string {
  return import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('GEMINI_API_KEY') || '';
}

async function askGemini(history: AiMessage[], key: string): Promise<string | null> {
  const context = history.slice(-6).map((m) => `${m.sender}: ${m.text}`).join('\n');
  const response = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: context }] }],
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      }),
    },
  );
  if (!response.ok) return null;
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
}

/** Uses live Gemini when it is on and has a key, and the campus handbook otherwise. */
export async function askMentor(history: AiMessage[], offline: boolean): Promise<Pick<AiMessage, 'text' | 'official'>> {
  const question = history[history.length - 1]?.text ?? '';
  const key = getApiKey();
  if (!offline && key) {
    try {
      const text = await askGemini(history, key);
      if (text) return { text };
    } catch {
      // No connection: answer from the handbook below.
    }
  }
  return { text: answerOffline(question), official: true };
}
