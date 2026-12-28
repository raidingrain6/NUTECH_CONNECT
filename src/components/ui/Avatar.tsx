import { initials } from '../../lib/format';

const COLOURS = [
  ['#CFE7DC', '#0A4F40'],
  ['#FBE3B0', '#6B4700'],
  ['#D7E3F8', '#294A87'],
  ['#F6D5D3', '#7F141C'],
  ['#E3DDF3', '#4A3A7A'],
];

/** Coloured initials. The same name always gets the same colour. */
export function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const sum = [...name].reduce((total, letter) => total + letter.charCodeAt(0), 0);
  const [background, color] = COLOURS[sum % COLOURS.length];
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-full font-bold"
      style={{ width: size, height: size, background, color, fontSize: Math.round(size * 0.38) }}
    >
      {initials(name)}
    </span>
  );
}
