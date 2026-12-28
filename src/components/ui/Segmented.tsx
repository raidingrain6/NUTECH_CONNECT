interface SegmentedProps<T extends string> {
  label: string;
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T | null;
  onChange: (value: T) => void;
}

/** A row of options where one can be selected. */
export function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex gap-0.5 rounded-xl bg-sunken p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`h-9 min-w-0 flex-auto truncate rounded-[9px] px-1.5 text-label font-semibold transition-colors ${
            option.value === value ? 'bg-card text-ink' : 'text-subtle hover:text-ink'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
