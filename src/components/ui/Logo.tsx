import { GraduationCap } from 'lucide-react';

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-[17px] font-bold leading-[22px] text-white">
      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-brand-gold text-brand-deep">
        <GraduationCap size={22} aria-hidden />
      </span>
      NUTECH Connect
    </span>
  );
}
