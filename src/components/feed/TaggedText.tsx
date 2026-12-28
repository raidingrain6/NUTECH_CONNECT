/** Post text with its #tags highlighted. */
export function TaggedText({ text }: { text: string }) {
  return (
    <p className="whitespace-pre-line break-words">
      {text.split(/(#\w+)/g).map((part, index) =>
        part.startsWith('#') ? <strong key={index} className="font-bold text-primary">{part}</strong> : part,
      )}
    </p>
  );
}
