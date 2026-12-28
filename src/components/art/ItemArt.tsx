import { Package } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ItemArtName } from '../../types';

const ART: Record<ItemArtName, ReactNode> = {
  books: (
    <>
      <rect x="118" y="136" width="170" height="26" rx="5" fill="#7F141C"/>
      <rect x="126" y="141" width="162" height="16" fill="#FFF7E6"/>
      <rect x="128" y="108" width="160" height="28" rx="5" fill="#33589E"/>
      <rect x="136" y="113" width="152" height="18" fill="#FFF7E6"/>
      <rect x="112" y="78" width="168" height="30" rx="5" fill="#0B5D4B"/>
      <rect x="120" y="83" width="160" height="20" fill="#FFF7E6"/>
      <rect x="0" y="162" width="400" height="28" fill="#A9D2C0"/>
    </>
  ),
  coat: (
    <>
      <path d="M150 40l34-16h32l34 16 26 90-24 8-12-34v90h-80v-90l-12 34-24-8z" fill="#FFFFFF"/>
      <path d="M184 24l16 40 16-40" fill="#DCE3DE"/>
      <path d="M200 64v126" stroke="#DCE3DE" strokeWidth="3"/>
      <rect x="212" y="120" width="24" height="26" rx="3" fill="#EAEFEB"/>
      <rect x="290" y="126" width="72" height="44" rx="6" fill="#8C1822"/>
      <path d="M312 126v-10h28v10" stroke="#7F141C" strokeWidth="6" fill="none"/>
      <rect x="0" y="170" width="400" height="20" fill="#EFCB85"/>
    </>
  ),
  key: (
    <>
      <path d="M200 -10C130 40 150 70 190 86" stroke="#8C1822" strokeWidth="16" fill="none"/>
      <path d="M200 -10c60 50 40 76 4 96" stroke="#B3303B" strokeWidth="16" fill="none"/>
      <circle cx="196" cy="104" r="26" stroke="#6B4700" strokeWidth="12" fill="none"/>
      <path d="M196 130v48M196 152h22M196 172h16" stroke="#6B4700" strokeWidth="12" strokeLinecap="round"/>
    </>
  ),
  calculator: (
    <>
      <rect x="146" y="22" width="108" height="150" rx="14" fill="#33589E" />
      <rect x="158" y="36" width="84" height="32" rx="6" fill="#CFE7DC" />
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2].map((column) => (
          <rect key={`${row}${column}`} x={158 + column * 30} y={80 + row * 28} width="24" height="20" rx="5" fill={row === 2 && column === 2 ? '#F5B83D' : '#FFFFFF'} />
        )),
      )}
    </>
  ),
};

const BACKGROUND: Record<ItemArtName, string> = { books: '#CFE7DC', coat: '#FBE3B0', key: '#F6D5D3', calculator: '#D7E3F8' };

/** Picture for a listing or a lost item. New items without one get a parcel icon. */
export function ItemArt({ name }: { name?: ItemArtName }) {
  if (!name) {
    return (
      <div className="flex h-[175px] items-center justify-center bg-sunken text-subtle">
        <Package size={64} strokeWidth={1.4} aria-hidden />
      </div>
    );
  }
  return (
    <div className="h-[175px] overflow-hidden" style={{ background: BACKGROUND[name] }}>
      <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden>{ART[name]}</svg>
    </div>
  );
}
