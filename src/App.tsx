import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { FindYourCutSection } from './components/FindYourCutSection';
import { Hero } from './components/Hero';
import { CoursesSection } from './components/CoursesSection';
import { EnrollModal, ReelModal, type ReelModalData } from './components/MediaModal';
import { Navbar } from './components/Navbar';
import { OutcomesBand } from './components/OutcomesBand';
import { PageLoader } from './components/PageLoader';
import { ReviewsSection } from './components/ReviewsSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { formatTimecode24 } from './components/Timecode';
import { TimelineChrome } from './components/TimelineChrome';
import { WhyUsSection } from './components/WhyUsSection';
import { MEDIA_ASSETS, type Course, type StudentReel } from './data/content';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeReel, setActiveReel] = useState<ReelModalData | null>(null);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollMode, setEnrollMode] = useState<'enroll' | 'workshop'>('enroll');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollProgress(ratio);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const openEnroll = useCallback((course?: Course) => {
    setSelectedCourse(course ?? null);
    setEnrollMode('enroll');
    setEnrollOpen(true);
  }, []);

  const openWorkshop = useCallback(() => {
    setSelectedCourse(null);
    setEnrollMode('workshop');
    setEnrollOpen(true);
  }, []);

  const openMainReel = useCallback(() => {
    setActiveReel({
      title: 'Cuts & Frames 2026 Showreel',
      subtitle: 'ACADEMY MASTER · 24FPS',
      image: MEDIA_ASSETS.editingSuite,
      durationSec: 102,
      sceneCaption: 'REEL 2026 / MASTER',
    });
  }, []);

  const openStudentReel = useCallback((reel: StudentReel) => {
    setActiveReel({
      title: reel.title,
      subtitle: `${reel.student} · ${reel.software}`,
      image: reel.image,
      durationSec: 75,
      sceneCaption: reel.sceneCaption,
    });
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScrollProgress(0);
  }, []);

  const handleStartLearning = useCallback(() => {
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      openEnroll();
    }
  }, [openEnroll]);

  const timecode = formatTimecode24(scrollProgress, 240);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] relative">
      {loading && <PageLoader onComplete={handleLoaderComplete} />}

      <TimelineChrome scrollProgress={scrollProgress} />
      <Navbar timecode={timecode} onEnroll={() => openEnroll()} />

      <main className="md:pl-[18px]">
        <Hero
          ready={!loading}
          onStartLearning={handleStartLearning}
          onWatchReel={openMainReel}
        />
        <CoursesSection onEnroll={(course) => openEnroll(course)} />
        <ShowcaseSection onOpenReel={openStudentReel} />
        <WhyUsSection />
        <OutcomesBand />
        <ReviewsSection />
        <FindYourCutSection
          onEnroll={(course) => openEnroll(course)}
          onOpenWorkshop={openWorkshop}
        />
      </main>

      <div className="md:pl-[18px]">
        <Footer onBackToTop={handleBackToTop} />
      </div>

      <ReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
      <EnrollModal
        open={enrollOpen}
        mode={enrollMode}
        selectedCourse={selectedCourse}
        onClose={() => setEnrollOpen(false)}
      />
    </div>
  );
}
