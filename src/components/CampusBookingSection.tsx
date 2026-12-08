import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
  TrainFront,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CAMPUS_ADDRESS,
  COURSES,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../data/courses';
import { useInView } from '../hooks/useInView';

interface CampusBookingSectionProps {
  preselectedCourse: string;
}

const TIMING_OPTIONS = [
  'Morning Batch (8:00 AM – 12:00 PM)',
  'Afternoon Batch (12:00 PM – 4:00 PM)',
  'Evening Batch (4:00 PM – 8:00 PM)',
];

export function CampusBookingSection({
  preselectedCourse,
}: CampusBookingSectionProps) {
  const { ref, isVisible } = useInView(0.1);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseInterest, setCourseInterest] = useState(
    preselectedCourse || COURSES[0].title
  );
  const [timing, setTiming] = useState(TIMING_OPTIONS[0]);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (preselectedCourse) {
      setCourseInterest(preselectedCourse);
      setSubmittedRef(null);
    }
  }, [preselectedCourse]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAMPUS_ADDRESS);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const validate = () => {
    const nextErrors: { name?: string; phone?: string } = {};
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s\-+]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    // Accepts 10-digit Indian mobile numbers (optional leading 0 or 91)
    const phoneRegex = /^(?:91|0)?[6-9]\d{9}$/;
    if (!phoneRegex.test(cleanedPhone)) {
      nextErrors.phone =
        'Enter a valid 10-digit mobile number (e.g., 9811XXXXXX).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refCode = `ACTC-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setPhone('');
    setErrors({});
  };

  return (
    <section
      id="campus"
      className="py-16 sm:py-24 bg-white border-t border-slate-200"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-element ${
            isVisible ? 'is-visible' : ''
          } max-w-2xl mb-12`}
        >
          <p className="text-xs font-mono font-semibold text-[#2563EB] tracking-wider mb-2">
            Visit Ashram Campus · Free Trial Lab
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B132B] tracking-tight [text-wrap:balance]">
            Experience a Live Practical Session Before You Enroll
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Campus Info & Stylized Ashram Metro Connectivity Map */}
          <div
            className={`reveal-element ${
              isVisible ? 'is-visible' : ''
            } lg:col-span-6 flex flex-col justify-between rounded-2xl bg-[#0B132B] text-white border border-[#1E293B] p-7 sm:p-8 gap-6`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                    Hari Nagar Ashram Campus
                  </h3>
                  <p className="text-xs font-mono text-[#F59E0B] mt-1">
                    2 Min Walk from Ashram Metro Station (Pink Line)
                  </p>
                </div>
                <TrainFront
                  className="w-6 h-6 text-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-3.5 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-white font-medium">
                      61, Mathura Road Flyover, Hari Nagar Ashram
                    </div>
                    <div className="text-slate-400">
                      Near Hari Mandir, New Delhi - 110014
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock
                    className="w-4 h-4 text-[#2563EB] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Mon–Sat: 8:00 AM – 8:00 PM (Flexible Batches)</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    className="w-4 h-4 text-[#F59E0B] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={PHONE_HREF}
                    className="font-mono font-semibold text-white hover:text-[#F59E0B] transition-colors"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href="https://maps.google.com/?q=61+Mathura+Road+Flyover+Hari+Nagar+Ashram+New+Delhi+110014"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Open in Maps</span>
                </a>
              </div>
            </div>

            {/* Clean Custom SVG Transit & Connectivity Map */}
            <div className="rounded-xl bg-[#080F23] border border-white/12 p-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                <span>Campus Transit Corridor</span>
                <span className="text-[#F59E0B]">NH-19 · Mathura Rd</span>
              </div>

              <svg
                viewBox="0 0 460 170"
                className="w-full h-auto"
                role="img"
                aria-label="Stylized transit map showing ACTC Computer Education on Mathura Road Flyover near Ashram Metro Station and Hari Mandir"
              >
                {/* Subtle street grid */}
                <line x1="0" y1="52" x2="460" y2="52" stroke="#1E293B" strokeWidth="1" />
                <line x1="0" y1="118" x2="460" y2="118" stroke="#1E293B" strokeWidth="1" />
                <line x1="120" y1="0" x2="120" y2="170" stroke="#1E293B" strokeWidth="1" />
                <line x1="340" y1="0" x2="340" y2="170" stroke="#1E293B" strokeWidth="1" />

                {/* Mathura Road Flyover Artery */}
                <path
                  d="M 16 112 L 444 58"
                  stroke="#334155"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 16 112 L 444 58"
                  stroke="#64748B"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />

                {/* Ring Road / Pink Line Crossing */}
                <path
                  d="M 145 14 L 185 156"
                  stroke="#EC4899"
                  strokeOpacity="0.55"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Bhogal Label */}
                <text x="26" y="138" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  Bhogal / Jangpura
                </text>

                {/* Lajpat Nagar Label */}
                <text x="34" y="34" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  Lajpat Nagar
                </text>

                {/* Ashram Metro Pink Line Node */}
                <circle cx="166" cy="92" r="7" fill="#EC4899" />
                <circle cx="166" cy="92" r="3" fill="#080F23" />
                <text x="180" y="128" fill="#F472B6" fontSize="10" fontFamily="monospace">
                  Ashram Metro (Pink Line)
                </text>

                {/* Hari Mandir Landmark */}
                <rect x="255" y="106" width="8" height="8" rx="1.5" fill="#64748B" />
                <text x="268" y="114" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  Near Hari Mandir
                </text>

                {/* ACTC Campus Pin */}
                <circle cx="295" cy="77" r="14" fill="#2563EB" fillOpacity="0.25" />
                <circle cx="295" cy="77" r="7" fill="#2563EB" stroke="#F8FAFC" strokeWidth="2" />
                <rect x="228" y="24" width="184" height="28" rx="6" fill="#13224A" stroke="#2563EB" strokeWidth="1" />
                <text x="239" y="42" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
                  ACTC Campus · 61 Mathura Rd
                </text>
              </svg>
            </div>
          </div>

          {/* Right Column: Interactive Book Free Demo Form */}
          <div
            id="book-demo"
            className={`reveal-element ${
              isVisible ? 'is-visible' : ''
            } lg:col-span-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 sm:p-8 flex flex-col justify-center`}
          >
            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="py-6 text-left space-y-5"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold text-emerald-700 mb-1">
                    Demo Seat Reserved · Ref {submittedRef}
                  </p>
                  <h3 className="font-display font-bold text-2xl text-[#0B132B]">
                    Thank you, {name.trim()}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Your free practical demo request for{' '}
                    <strong className="text-[#0B132B]">{courseInterest}</strong>{' '}
                    ({timing}) has been logged. Our Ashram campus counselor will
                    confirm your lab slot on{' '}
                    <span className="font-mono text-[#0B132B]">{phone}</span>.
                  </p>
                </div>

                <div className="rounded-xl bg-white border border-slate-200 p-4 text-xs sm:text-sm text-slate-600 space-y-1">
                  <div className="font-semibold text-[#0B132B]">
                    Need immediate batch timings?
                  </div>
                  <div>
                    Call our Hari Nagar Ashram desk directly at{' '}
                    <a
                      href={PHONE_HREF}
                      className="font-mono font-semibold text-[#2563EB] hover:underline"
                    >
                      {PHONE_DISPLAY}
                    </a>
                    .
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-[#0B132B] transition-colors cursor-pointer"
                >
                  Book Another Demo Session
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#0B132B]">
                    Book a Free Demo Class
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Get free career counseling and sit for a 1:1 practical lab
                    session with our senior faculty.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="demo-name"
                    className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                  >
                    Student Full Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="e.g., Aarav Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-lg bg-white border px-4 py-3 text-sm text-[#0B132B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 transition-colors ${
                      errors.name
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="demo-phone"
                    className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                  >
                    Mobile Number (For Batch Confirmation)
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="e.g., 9811234567"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-lg bg-white border px-4 py-3 font-mono text-sm text-[#0B132B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 transition-colors ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-course"
                      className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                    >
                      Course Interest
                    </label>
                    <select
                      id="demo-course"
                      value={courseInterest}
                      onChange={(e) => setCourseInterest(e.target.value)}
                      className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-3 text-sm text-[#0B132B] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-timing"
                      className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                    >
                      Preferred Timing
                    </label>
                    <select
                      id="demo-timing"
                      value={timing}
                      onChange={(e) => setTiming(e.target.value)}
                      className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-3 text-sm text-[#0B132B] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25"
                    >
                      {TIMING_OPTIONS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-lg bg-[#2563EB] hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm sm:text-base transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B132B]"
                >
                  Confirm Free Demo Class
                </button>

                <p className="text-xs text-slate-500 text-center">
                  Zero registration fee for demo sessions · Walk-ins welcome at
                  Hari Nagar Ashram
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
