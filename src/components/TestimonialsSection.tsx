import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from 'lucide-react';
import { useState } from 'react';
import { TESTIMONIALS } from '../data/courses';
import { useInView } from '../hooks/useInView';

export function TestimonialsSection() {
  const { ref, isVisible } = useInView(0.12);
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  const handlePrev = () => {
    setActiveMobileIdx((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveMobileIdx((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with 4.7/5 Aggregate Rating */}
        <div
          className={`reveal-element ${
            isVisible ? 'is-visible' : ''
          } flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold text-[#2563EB] tracking-wider mb-2">
              Student Outcomes &amp; Reviews
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B132B] tracking-tight [text-wrap:balance]">
              Trusted by Learners Across Ashram, Lajpat Nagar &amp; Bhogal
            </h2>
          </div>

          {/* Aggregate Rating Callout */}
          <div className="inline-flex items-center gap-4 rounded-xl bg-white border border-slate-200 px-5 py-3.5 shrink-0">
            <div>
              <div className="font-mono font-bold text-2xl text-[#0B132B] tabular-nums leading-none">
                4.7 <span className="text-sm font-normal text-slate-500">/ 5.0</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Verified Student Rating
              </div>
            </div>
            <div className="h-9 w-px bg-slate-200" aria-hidden="true" />
            <div className="flex items-center gap-0.5" aria-label="4.7 out of 5 stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= 4
                      ? 'fill-[#F59E0B] text-[#F59E0B]'
                      : 'fill-[#F59E0B]/60 text-[#F59E0B]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop 2x2 Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              style={{ transitionDelay: `${idx * 65}ms` }}
              className={`reveal-element ${
                isVisible ? 'is-visible' : ''
              } rounded-2xl bg-white border border-slate-200 p-7 flex flex-col justify-between gap-5`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-300" aria-hidden="true" />
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <p className="text-xs font-mono text-[#2563EB] leading-relaxed">
                  Outcome: {item.beforeOutcome}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-display font-bold text-sm text-[#0B132B]">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {item.role} · {item.courseTaken}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{item.locality}</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Interactive Carousel */}
        <div className="md:hidden">
          <article className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({
                    length: TESTIMONIALS[activeMobileIdx].rating,
                  }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {activeMobileIdx + 1} / {TESTIMONIALS.length}
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                &ldquo;{TESTIMONIALS[activeMobileIdx].quote}&rdquo;
              </p>

              <p className="text-xs font-mono text-[#2563EB] leading-relaxed">
                Outcome: {TESTIMONIALS[activeMobileIdx].beforeOutcome}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="font-display font-bold text-sm text-[#0B132B]">
                {TESTIMONIALS[activeMobileIdx].name}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {TESTIMONIALS[activeMobileIdx].role} ·{' '}
                {TESTIMONIALS[activeMobileIdx].locality}
              </div>
            </div>
          </article>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveMobileIdx(i)}
                  aria-label={`View review by ${t.name}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === activeMobileIdx
                      ? 'w-6 bg-[#2563EB]'
                      : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-[#0B132B] hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-[#0B132B] hover:bg-slate-50 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
