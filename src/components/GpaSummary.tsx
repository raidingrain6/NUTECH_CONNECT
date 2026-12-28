import { Award, Sparkles } from 'lucide-react';
import { getStanding, SCHOLARSHIP_CGPA } from '../lib/gpa';
import { Button } from './ui/Button';

export function GpaSummary({ cgpa, credits, onAskAi }: { cgpa: number; credits: number; onAskAi: () => void }) {
  const standing = getStanding(cgpa);
  return (
    <section aria-label="GPA summary" className="flex flex-col gap-5 rounded-[20px] bg-brand-green p-5 text-white lg:flex-row lg:items-center lg:gap-10 lg:px-8 lg:py-7">
      <div className="flex shrink-0 items-end justify-between lg:block">
        <div>
          <p className="font-semibold">Cumulative GPA</p>
          <p className="text-[56px] font-extrabold leading-[60px] tracking-tight lg:text-[76px] lg:leading-[80px]">{cgpa.toFixed(2)}</p>
        </div>
        <p>{credits} credit hours</p>
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="flex items-center gap-2.5 text-heading font-bold"><Award size={26} aria-hidden className="text-brand-gold" />{standing.title}</h2>
        <p className="mt-2 lg:text-large">{standing.message}</p>
        <div aria-hidden className="relative mt-4 h-4">
          <div className="absolute inset-x-0 top-[3px] h-2.5 rounded-full bg-white/20" />
          <div className="absolute left-0 top-[3px] h-2.5 rounded-full bg-brand-gold transition-[width] duration-500" style={{ width: `${(cgpa / 4) * 100}%` }} />
          <div className="absolute top-0 h-4 w-[3px] bg-white" style={{ left: `${(SCHOLARSHIP_CGPA / 4) * 100}%` }} />
        </div>
        <p className="mt-2 flex justify-between text-caption"><span>0</span><span>Scholarship line 3.5</span></p>
      </div>
      <Button variant="white" size="lg" icon={Sparkles} onClick={onAskAi}>Ask AI about my GPA</Button>
    </section>
  );
}
