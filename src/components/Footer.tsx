import { MapPin, Phone } from 'lucide-react';
import {
  CAMPUS_ADDRESS,
  COURSES,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../data/courses';
import { LogoMark } from './LogoMark';

interface FooterProps {
  onSelectCourseId: (courseId: string) => void;
}

export function Footer({ onSelectCourseId }: FooterProps) {
  return (
    <footer className="bg-[#080F23] text-slate-300 border-t border-white/10 pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-3 text-white font-display font-bold text-lg tracking-tight"
            >
              <LogoMark className="w-9 h-9 shrink-0" />
              <span>ACTC Computer Education</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              Premier computer training and IT career institute in South Delhi
              since 1999. Dedicated to 1:1 practical coding labs and career
              readiness.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  All Courses
                </a>
              </li>
              <li>
                <a href="#hero-finder" className="hover:text-white transition-colors">
                  Quick Syllabus Finder
                </a>
              </li>
              <li>
                <a href="#advantage" className="hover:text-white transition-colors">
                  Why ACTC (Est. 1999)
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Student Reviews (4.7★)
                </a>
              </li>
              <li>
                <a href="#book-demo" className="hover:text-white transition-colors">
                  Book Free Demo Class
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Popular Courses
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COURSES.slice(0, 5).map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourseId(course.id)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Contact */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Campus Address
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{CAMPUS_ADDRESS}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={PHONE_HREF}
                  className="font-mono text-white hover:text-[#F59E0B] transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
              <div className="text-xs text-slate-500 pt-1">
                Mon–Sat · 8:00 AM – 8:00 PM
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 1999–2026 ACTC Computer Education, Hari Nagar Ashram, New Delhi.
            All rights reserved.
          </p>
          <p className="font-mono">
            25+ Years of Practical IT Training
          </p>
        </div>
      </div>
    </footer>
  );
}
