/** Renders the small part of markdown the AI mentor uses: bullets and bold. */
export function FormattedText({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-1 break-words">
      {text.split('\n').filter((line) => line.trim()).map((line, index) => {
        const trimmed = line.trim();
        const isBullet = /^[-•*]\s/.test(trimmed);
        const parts = trimmed.replace(/^[-•*]\s+/, '').split(/(\*\*.*?\*\*)/g);
        return (
          <p key={index} className={isBullet ? 'flex gap-2' : ''}>
            {isBullet && <span aria-hidden>•</span>}
            <span className="min-w-0">
              {parts.map((part, i) =>
                part.startsWith('**') && part.endsWith('**') && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
              )}
            </span>
          </p>
        );
      })}
    </div>
  );
}
