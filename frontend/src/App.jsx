import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExercisesSection from './components/ExercisesSection';
import TestSimulationSection from './components/TestSimulationSection';
import ExamPage from './pages/ExamPage';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (pathname.startsWith('/preparation/test-blanc')) {
    return (
      <ExamPage
        onExit={() => {
          window.history.pushState({}, '', '/');
          setPathname('/');
        }}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EEF4FF] p-3 sm:p-5 lg:p-7">
        <div className="mx-auto max-w-[1360px] rounded-[24px] sm:rounded-[32px] border border-[#163B70]/[0.07] bg-white shadow-[0_28px_80px_-28px_rgba(22,59,112,0.12)]">
          <Navbar />
          <main>
            <HeroSection />
            <ExercisesSection />
            <TestSimulationSection />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
