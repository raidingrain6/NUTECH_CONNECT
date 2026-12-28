import { useEffect, useState } from 'react';

const SIZE = 21;
const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);

function pattern(seedText: string) {
  let seed = [...seedText].reduce((hash, letter) => (hash * 31 + letter.charCodeAt(0)) % 2147483647, 7);
  let path = '';
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      seed = (seed * 48271) % 2147483647;
      if (!inFinder(x, y) && seed % 100 < 48) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return path;
}

/** Decorative code that changes every minute. It is not a scannable QR code. */
export function PassCode({ id }: { id: string }) {
  const [minute, setMinute] = useState(() => Math.floor(Date.now() / 60000));

  useEffect(() => {
    const timer = setInterval(() => setMinute(Math.floor(Date.now() / 60000)), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <svg width="150" height="150" viewBox={`0 0 ${SIZE} ${SIZE}`} shapeRendering="crispEdges" role="img" aria-label="Demo pass code">
      <path d={pattern(`${id}-${minute}`)} fill="#13211C" />
      {[[0, 0], [14, 0], [0, 14]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#13211C" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#13211C" />
        </g>
      ))}
    </svg>
  );
}
