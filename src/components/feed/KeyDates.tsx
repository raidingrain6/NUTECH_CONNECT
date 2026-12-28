import { KEY_DATES } from '../../data/campus';

/** The three dates students ask about most. Phones show only the urgent one. */
export function KeyDates() {
  return (
    <section aria-label="Key dates" className="grid gap-5 rounded-[20px] bg-brand-green p-4 text-white md:grid-cols-3 lg:px-6 lg:py-[22px]">
      {KEY_DATES.map((date) => (
        <div key={date.title} className={`items-center gap-4 ${date.urgent ? 'flex' : 'hidden md:flex'}`}>
          <div className={`flex h-16 w-[60px] shrink-0 flex-col items-center justify-center rounded-[14px] text-brand-deep ${date.urgent ? 'bg-brand-gold' : 'bg-white'}`}>
            <span className="text-[26px] font-extrabold leading-7">{date.day}</span>
            <span className="text-caption font-semibold">{date.month}</span>
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold">{date.title}</p>
            <p className="text-caption">{date.detail}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
