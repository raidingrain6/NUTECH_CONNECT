import type { CampusEvent } from '../../types';

const ART = {
  career: (
    <>
      <circle cx="70" cy="0" r="120" fill="#0F6F5A"/>
      <rect x="344" y="44" width="150" height="200" rx="12" fill="#083F34"/>
      <rect x="330" y="30" width="150" height="200" rx="12" fill="#FFFFFF"/>
      <circle cx="366" cy="66" r="17" fill="#CFE7DC"/>
      <rect x="394" y="56" width="66" height="8" rx="4" fill="#0B5D4B"/>
      <rect x="394" y="71" width="44" height="6" rx="3" fill="#CFE7DC"/>
      <rect x="348" y="102" width="114" height="7" rx="3.5" fill="#DCE3DE"/>
      <rect x="348" y="118" width="96" height="7" rx="3.5" fill="#DCE3DE"/>
      <rect x="348" y="134" width="108" height="7" rx="3.5" fill="#DCE3DE"/>
      <circle cx="478" cy="146" r="32" fill="#F5B83D"/>
      <path d="M463 147l10 10 20-21" stroke="#083F34" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  hackathon: (
    <>
      <rect x="300" y="36" width="230" height="160" rx="14" fill="#1F3B70"/>
      <rect x="286" y="24" width="230" height="160" rx="14" fill="#FFFFFF"/>
      <rect x="286" y="24" width="230" height="30" rx="14" fill="#F5B83D"/>
      <path d="M352 88l-28 24 28 24M450 88l28 24-28 24M416 78l-30 70" stroke="#33589E" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="60" cy="230" r="110" fill="#456CB4"/>
    </>
  ),
};

export function EventArt({ name }: { name: CampusEvent['art'] }) {
  return (
    <div className={`h-[200px] overflow-hidden ${name === 'career' ? 'bg-brand-green' : 'bg-[#33589E]'}`}>
      <svg viewBox="0 0 560 220" preserveAspectRatio="xMaxYMin slice" className="h-full w-full" aria-hidden>
        {ART[name]}
      </svg>
    </div>
  );
}
