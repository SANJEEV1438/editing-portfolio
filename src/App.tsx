import { lazy, Suspense, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AmbientBackground } from './components/AmbientBackground';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { SparkCursor } from './components/SparkCursor';
import { HeroSection } from './sections/HeroSection';
import { GlanceSection } from './sections/GlanceSection';
import { SelectedWorksSection } from './sections/SelectedWorksSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { SkillsToolkitSection } from './sections/SkillsToolkitSection';
import { ShowreelSection } from './sections/ShowreelSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Ambient3DCanvas = lazy(() =>
  import('./components/three/Ambient3DCanvas').then((m) => ({
    default: m.Ambient3DCanvas,
  }))
);

export function App() {
  const [, setLoaded] = useState(false);
  const prefersReduced = Boolean(useReducedMotion());
  const mainRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReduced) return;

      const sections = gsap.utils.toArray<HTMLElement>('.sec');
      sections.forEach((sec) => {
        if (sec.id === 'projects') return;
        gsap.fromTo(
          sec,
          { opacity: 0.85, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 86%',
              end: 'top 45%',
              scrub: false,
              once: true,
            },
          }
        );
      });
    },
    { scope: mainRef, dependencies: [prefersReduced] }
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={mainRef} className="relative min-h-screen bg-[#050507] text-[#f3f4f6]">
        <Preloader onComplete={() => setLoaded(true)} />
        <AmbientBackground />

        <WebGLErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Ambient3DCanvas reducedMotion={prefersReduced} />
          </Suspense>
        </WebGLErrorBoundary>

        <SparkCursor />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <GlanceSection />
          <SelectedWorksSection />
          <AboutSection />
          <ServicesSection />
          <SkillsToolkitSection />
          <ShowreelSection />
          <ContactSection />
        </main>

        <FooterSection />
      </div>
    </MotionConfig>
  );
}

export default App;
