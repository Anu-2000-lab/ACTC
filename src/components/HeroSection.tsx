import { ArrowRight, Award, Check, Code2, Phone, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  HERO_IDE_TRACKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  TERMINAL_TRACKS,
} from '../data/courses';
import { useCountUp, useInView } from '../hooks/useInView';
import { CircuitCanvas } from './CircuitCanvas';

interface HeroSectionProps {
  onSelectCourseId: (courseId: string) => void;
}

export function HeroSection({ onSelectCourseId }: HeroSectionProps) {
  const [activeTabId, setActiveTabId] = useState(HERO_IDE_TRACKS[0].id);
  const [trackIndex, setTrackIndex] = useState(0);
  const [typedText, setTypedText] = useState(TERMINAL_TRACKS[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const activeTrack =
    HERO_IDE_TRACKS.find((t) => t.id === activeTabId) ?? HERO_IDE_TRACKS[0];

  // Live Terminal Typing Effect (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedText(TERMINAL_TRACKS[0]);
      return;
    }

    const fullText = TERMINAL_TRACKS[trackIndex];
    let timeoutId: number;

    if (!isDeleting && typedText.length < fullText.length) {
      timeoutId = window.setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 36);
    } else if (!isDeleting && typedText.length === fullText.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2100);
    } else if (isDeleting && typedText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length - 1));
      }, 20);
    } else if (isDeleting && typedText.length === 0) {
      setIsDeleting(false);
      setTrackIndex((prev) => (prev + 1) % TERMINAL_TRACKS.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, isDeleting, trackIndex]);

  // Animated Stat Strip Observer
  const { ref: statsRef, isVisible: statsVisible } = useInView(0.2);
  const yearsCount = useCountUp(25, statsVisible, 0, 1100);
  const ratingCount = useCountUp(4.7, statsVisible, 1, 1200);
  const alumniCount = useCountUp(10000, statsVisible, 0, 1400);
  const practicalCount = useCountUp(100, statsVisible, 0, 1100);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B132B] text-slate-100 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20"
    >
      <CircuitCanvas />

      {/* Subtle radial atmospheric depth */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#2563EB]/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Terminal */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F59E0B] tracking-wide mb-5">
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Trusted Since 1999 · Hari Nagar Ashram, South Delhi</span>
            </div>

            <h1
              className="font-display font-extrabold text-white tracking-tight leading-[1.12] [text-wrap:balance] mb-5"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              Bridge the Gap Between Classroom Theory &amp; High-Growth IT Careers
            </h1>

            {/* Terminal Typing Bar */}
            <div
              aria-live="polite"
              className="mb-6 rounded-lg bg-[#080F23] border border-white/12 px-4 py-3 flex items-center gap-3 font-mono text-xs sm:text-sm text-slate-200 max-w-2xl"
            >
              <Terminal className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
              <div className="min-w-0 flex-1 truncate">
                <span className="text-[#F59E0B] mr-2 select-none">&gt;</span>
                <span>{typedText}</span>
                <span
                  className="inline-block w-2 h-4 ml-1 align-middle bg-[#2563EB] opacity-90"
                  aria-hidden="true"
                />
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Hands-on coding, industry software mastery, and dedicated job placement
              assistance for school students (Class 6–12), college undergraduates, and
              working professionals at Mathura Road Flyover, Ashram.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-blue-500 active:scale-[0.98] text-white font-semibold text-sm sm:text-base transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-white font-mono font-medium text-sm sm:text-base transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive IDE Course Finder / Syllabus Preview */}
          <div id="hero-finder" className="lg:col-span-5 flex flex-col">
            <div className="h-full flex flex-col rounded-xl bg-[#0F172A] border border-white/15 shadow-2xl overflow-hidden">
              {/* IDE Window Chrome */}
              <div className="px-4 py-3 bg-[#080F23] border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" aria-hidden="true" />
                  <span className="ml-2 font-mono text-xs text-slate-400 truncate">
                    {activeTrack.fileName}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
                  <Code2 className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Quick Syllabus</span>
                </span>
              </div>

              {/* Interactive Track Tabs */}
              <div
                role="tablist"
                aria-label="Course Track Preview"
                className="px-2 pt-2 bg-[#0B132B] border-b border-white/10 flex items-center gap-1 overflow-x-auto"
              >
                {HERO_IDE_TRACKS.map((track) => {
                  const isActive = track.id === activeTabId;
                  return (
                    <button
                      key={track.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(track.id)}
                      className={`px-3 py-2 text-xs font-medium rounded-t-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                        isActive
                          ? 'bg-[#0F172A] text-white border-[#2563EB]'
                          : 'text-slate-400 hover:text-slate-200 border-transparent'
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>

              {/* Code Snippet Preview */}
              <div className="p-4 sm:p-5 bg-[#0F172A] border-b border-white/10 font-mono text-xs leading-relaxed overflow-x-auto">
                {activeTrack.codeLines.map((line) => (
                  <div key={line.lineNum} className="flex gap-3">
                    <span className="text-slate-600 select-none tabular-nums">
                      {line.lineNum}
                    </span>
                    <span
                      className={
                        line.accent === 'keyword'
                          ? 'text-blue-400'
                          : line.accent === 'string'
                          ? 'text-amber-300'
                          : line.accent === 'highlight'
                          ? 'text-emerald-300'
                          : line.accent === 'comment'
                          ? 'text-slate-400'
                          : 'text-slate-200'
                      }
                    >
                      {line.content}
                    </span>
                  </div>
                ))}
              </div>

              {/* Syllabus Highlights & Direct Trigger */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 bg-[#111C3D]/60">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300 mb-3">
                    <span className="text-[#F59E0B]">{activeTrack.duration}</span>
                    <span className="text-slate-500" aria-hidden="true">
                      /
                    </span>
                    <span>{activeTrack.labSplit}</span>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    {activeTrack.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-400">
                    Offline 1:1 Lab · Ashram Campus
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCourseId(activeTrack.courseId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-500 px-3.5 py-2 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Full Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Animated Stat Strip */}
        <div
          ref={statsRef}
          className="mt-12 sm:mt-16 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <div>
            <div className="font-mono font-semibold text-3xl sm:text-4xl text-white tabular-nums">
              {yearsCount}+
            </div>
            <div className="mt-1 text-sm font-medium text-slate-300">
              Years in Ashram
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              Established 1999 · South Delhi
            </div>
          </div>

          <div>
            <div className="font-mono font-semibold text-3xl sm:text-4xl text-[#F59E0B] tabular-nums">
              {ratingCount.toFixed(1)}★
            </div>
            <div className="mt-1 text-sm font-medium text-slate-300">
              Student Rating
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              Verified Student &amp; Parent Reviews
            </div>
          </div>

          <div>
            <div className="font-mono font-semibold text-3xl sm:text-4xl text-white tabular-nums">
              {alumniCount.toLocaleString('en-IN')}+
            </div>
            <div className="mt-1 text-sm font-medium text-slate-300">
              Alumni Trained
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              Placed across Delhi NCR &amp; India
            </div>
          </div>

          <div>
            <div className="font-mono font-semibold text-3xl sm:text-4xl text-white tabular-nums">
              {practicalCount}%
            </div>
            <div className="mt-1 text-sm font-medium text-slate-300">
              Practical Lab Hours
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              Dedicated PC Workstation Per Learner
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
