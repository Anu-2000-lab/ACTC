import { CalendarCheck, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/courses';

interface MobileActionBarProps {
  onBookDemo: () => void;
}

export function MobileActionBar({ onBookDemo }: MobileActionBarProps) {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B132B]/95 backdrop-blur-md border-t border-white/15 px-3 py-2 shadow-2xl"
      role="region"
      aria-label="Quick mobile actions"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={PHONE_HREF}
          className="inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-lg bg-white/10 border border-white/20 text-white font-mono text-xs font-semibold active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
          <span>Call {PHONE_DISPLAY}</span>
        </a>
        <button
          type="button"
          onClick={onBookDemo}
          className="inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-lg bg-[#2563EB] text-white text-xs font-semibold active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
        >
          <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Book Free Demo</span>
        </button>
      </div>
    </div>
  );
}
