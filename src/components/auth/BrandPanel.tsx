import { TriangleAlert } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Logo } from '../ui/Logo';

/** Left half of the login page: shows a rumour being corrected. */
export function BrandPanel() {
  return (
    <section className="flex flex-col gap-5 bg-brand-deep px-6 pb-14 pt-10 text-white lg:w-[47%] lg:justify-between lg:px-14 lg:py-12">
      <Logo />
      <div aria-hidden className="hidden max-w-[568px] lg:block">
        <div className="mr-[68px] rounded-2xl bg-white p-7 pb-10 text-[#13211C] shadow-[0_18px_40px_rgba(0,0,0,0.25)]">
          <div className="flex items-center gap-3">
            <Avatar name="Haris Ali" />
            <div>
              <p className="text-base font-bold">Haris Ali</p>
              <p className="text-caption text-[#54645D]">Semester 4 · 30 min ago</p>
            </div>
          </div>
          <p className="mt-4 text-heading font-medium">I heard midterms are delayed to next Tuesday. Is this true?</p>
        </div>
        <div className="relative -mt-6 ml-[98px] flex items-center gap-4 rounded-[18px] bg-brand-gold px-[22px] py-5 text-[#3B2700] shadow-[0_18px_40px_rgba(0,0,0,0.25)]">
          <TriangleAlert size={34} className="shrink-0" />
          <div>
            <p className="text-heading font-bold">Rumour, not confirmed</p>
            <p>Midterms stay on 14 July. Checked against the Academic Registrar.</p>
          </div>
        </div>
      </div>
      <div>
        <h1 className="max-w-[520px] text-[34px] font-bold leading-[38px] tracking-tight lg:text-display">Know what is true on campus.</h1>
        <p className="mt-4 hidden max-w-[480px] text-large text-[#D3E5DD] lg:block">
          Fact-checked updates, department chats, your GPA and an AI mentor, in one place for NUTECH students.
        </p>
      </div>
    </section>
  );
}
