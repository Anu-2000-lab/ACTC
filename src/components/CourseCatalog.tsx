import { ArrowUpRight, BookOpen, CheckCircle2, Clock, Monitor, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  COURSE_TABS,
  COURSES,
  CourseCategory,
  CourseItem,
} from '../data/courses';
import { useInView } from '../hooks/useInView';

interface CourseCatalogProps {
  selectedCourseModalId: string | null;
  onCloseCourseModal: () => void;
  onOpenCourseModal: (courseId: string) => void;
  onEnquireForDemo: (courseTitle: string) => void;
}

function CourseCard({
  course,
  index,
  isVisible,
  onOpenModal,
}: {
  course: CourseItem;
  index: number;
  isVisible: boolean;
  onOpenModal: (id: string) => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const rotateY = x * 5;
    const rotateX = -y * 5;

    cardRef.current.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transitionDelay: `${index * 55}ms`,
        transitionProperty: 'transform, opacity, border-color, box-shadow',
        transitionDuration: '220ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`reveal-element ${
        isVisible ? 'is-visible' : ''
      } group flex flex-col justify-between rounded-xl bg-white border border-slate-200 hover:border-[#2563EB]/60 hover:shadow-xl hover:shadow-[#0B132B]/6 p-6 will-change-transform`}
    >
      <div>
        {/* Clean Unboxed Metadata Header (Zero-Pill Rule) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 mb-3">
          <span className="text-[#2563EB] font-semibold">{course.code}</span>
          <span className="flex items-center gap-1.5 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span>{course.duration}</span>
          </span>
        </div>

        <h3 className="font-display font-bold text-lg sm:text-xl text-[#0B132B] leading-snug mb-2 group-hover:text-[#2563EB] transition-colors">
          {course.title}
        </h3>

        <p className="text-xs font-medium text-slate-500 mb-3">
          {course.categoryLabel} · {course.audience}
        </p>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          {course.summary}
        </p>

        {/* Clean Unboxed Tech Tags separated typographically */}
        <div className="pt-4 border-t border-slate-100 mb-5">
          <div className="text-xs font-medium text-slate-500 mb-1.5">
            Core Skills Covered
          </div>
          <div className="font-mono text-xs text-[#0B132B] leading-relaxed">
            {course.skills.join(' · ')}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Monitor className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <span>{course.mode}</span>
        </span>

        <button
          type="button"
          onClick={() => onOpenModal(course.id)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B132B] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <span>Enquire Syllabus</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function CourseCatalog({
  selectedCourseModalId,
  onCloseCourseModal,
  onOpenCourseModal,
  onEnquireForDemo,
}: CourseCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const { ref, isVisible } = useInView(0.1);

  const filteredCourses =
    activeCategory === 'all'
      ? COURSES
      : COURSES.filter((c) => c.category === activeCategory);

  const modalCourse = selectedCourseModalId
    ? COURSES.find((c) => c.id === selectedCourseModalId) ?? null
    : null;

  // Close modal on Escape key
  useEffect(() => {
    if (!modalCourse) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseCourseModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalCourse, onCloseCourseModal]);

  return (
    <section id="courses" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-element ${
            isVisible ? 'is-visible' : ''
          } flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold text-[#2563EB] tracking-wider mb-2">
              Career-Focused Curriculum · 2026 Batches
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B132B] tracking-tight [text-wrap:balance]">
              Industry-Aligned Computer &amp; IT Training Programs
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Every program combines structured faculty lectures with 1:1 practical lab
            sessions at our Hari Nagar Ashram campus.
          </p>
        </div>

        {/* Interactive Filter Tabs with Animated Underline */}
        <div
          role="tablist"
          aria-label="Filter courses by category"
          className="mb-10 border-b border-slate-200 flex items-center gap-2 sm:gap-6 overflow-x-auto"
        >
          {COURSE_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative pb-3.5 pt-1 px-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'text-[#2563EB]'
                    : 'text-slate-600 hover:text-[#0B132B]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#2563EB] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, idx) => (
            <CourseCard
              key={course.id}
              course={course}
              index={idx}
              isVisible={isVisible}
              onOpenModal={onOpenCourseModal}
            />
          ))}
        </div>
      </div>

      {/* Course Syllabus & Pre-Filled Enquiry Modal */}
      {modalCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="syllabus-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B132B]/70 backdrop-blur-sm"
          onClick={onCloseCourseModal}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 mb-1.5">
                  <span className="text-[#2563EB] font-semibold">
                    {modalCourse.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{modalCourse.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{modalCourse.mode}</span>
                </div>
                <h3
                  id="syllabus-modal-title"
                  className="font-display font-bold text-2xl text-[#0B132B]"
                >
                  {modalCourse.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onCloseCourseModal}
                aria-label="Close syllabus modal"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0B132B] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              <p className="text-sm text-slate-600 leading-relaxed">
                {modalCourse.summary}
              </p>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
                <BookOpen
                  className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-semibold text-[#0B132B]">
                    Career Outcome
                  </div>
                  <div className="text-sm text-slate-700 mt-0.5">
                    {modalCourse.outcome}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-display font-semibold text-sm text-[#0B132B]">
                  Module-Wise Syllabus Breakdown
                </h4>
                <div className="space-y-3">
                  {modalCourse.syllabus.map((mod) => (
                    <div
                      key={mod.module}
                      className="rounded-lg border border-slate-200 p-4 bg-white"
                    >
                      <div className="font-display font-semibold text-sm text-[#0B132B] mb-2">
                        {mod.module}
                      </div>
                      <ul className="space-y-1.5">
                        {mod.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Available in Morning, Afternoon &amp; Evening Batches
              </span>
              <button
                type="button"
                onClick={() => {
                  const title = modalCourse.title;
                  onCloseCourseModal();
                  onEnquireForDemo(title);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Book Free Demo for This Course</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
