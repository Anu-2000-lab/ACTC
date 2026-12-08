import { useState } from 'react';
import { AdvantageBento } from './components/AdvantageBento';
import { CampusBookingSection } from './components/CampusBookingSection';
import { CourseCatalog } from './components/CourseCatalog';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [selectedCourseModalId, setSelectedCourseModalId] = useState<string | null>(null);
  const [preselectedCourse, setPreselectedCourse] = useState<string>('');

  const scrollToDemoBooking = () => {
    const el = document.getElementById('book-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const input = document.getElementById('demo-name');
      if (input) {
        window.setTimeout(() => input.focus({ preventScroll: true }), 450);
      }
    }
  };

  const handleEnquireForDemo = (courseTitle: string) => {
    setPreselectedCourse(courseTitle);
    scrollToDemoBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B132B]">
      <Navbar onBookDemo={scrollToDemoBooking} />

      <main className="flex-1">
        <HeroSection onSelectCourseId={(id) => setSelectedCourseModalId(id)} />

        <CourseCatalog
          selectedCourseModalId={selectedCourseModalId}
          onOpenCourseModal={(id) => setSelectedCourseModalId(id)}
          onCloseCourseModal={() => setSelectedCourseModalId(null)}
          onEnquireForDemo={handleEnquireForDemo}
        />

        <AdvantageBento />

        <TestimonialsSection />

        <CampusBookingSection preselectedCourse={preselectedCourse} />
      </main>

      <Footer onSelectCourseId={(id) => setSelectedCourseModalId(id)} />

      <MobileActionBar onBookDemo={scrollToDemoBooking} />
    </div>
  );
}
