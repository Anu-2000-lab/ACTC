import { Briefcase, CalendarClock, GraduationCap, Laptop } from 'lucide-react';
import { ADVANTAGES } from '../data/courses';
import { useInView } from '../hooks/useInView';

const PILLAR_ICONS = [GraduationCap, Laptop, Briefcase, CalendarClock];

export function AdvantageBento() {
  const { ref, isVisible } = useInView(0.12);

  return (
    <section
      id="advantage"
      className="py-16 sm:py-24 bg-white border-y border-slate-200"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-element ${
            isVisible ? 'is-visible' : ''
          } max-w-2xl mb-12`}
        >
          <p className="text-xs font-mono font-semibold text-[#2563EB] tracking-wider mb-2">
            The ACTC Advantage · Est. 1999
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B132B] tracking-tight [text-wrap:balance] mb-3">
            Built on Academic Heritage, Engineered for Modern Tech Careers
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Why over 10,000 students and working professionals across South Delhi
            trust ACTC Computer Education for practical software mastery.
          </p>
        </div>

        {/* Asymmetric 3-Column Bento Grid (2+1 and 1+2 span rhythm) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? GraduationCap;
            const isWide = item.span === 'wide';

            return (
              <div
                key={item.number}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className={`reveal-element ${isVisible ? 'is-visible' : ''} ${
                  isWide ? 'lg:col-span-2 bg-[#0B132B] text-white border-[#1E293B]' : 'lg:col-span-1 bg-[#F8FAFC] text-[#0B132B] border-slate-200'
                } rounded-2xl border p-7 sm:p-8 flex flex-col justify-between gap-6`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      isWide ? 'text-[#F59E0B]' : 'text-[#2563EB]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <Icon
                    className={`w-6 h-6 shrink-0 ${
                      isWide ? 'text-[#F59E0B]' : 'text-[#2563EB]'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3
                    className={`font-display font-bold text-xl sm:text-2xl tracking-tight mb-2.5 [text-wrap:balance] ${
                      isWide ? 'text-white' : 'text-[#0B132B]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
                      isWide ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t text-xs font-mono ${
                    isWide
                      ? 'border-white/12 text-slate-300'
                      : 'border-slate-200 text-slate-500'
                  }`}
                >
                  {item.metric}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
