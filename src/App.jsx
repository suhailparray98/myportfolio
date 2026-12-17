import { useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import CursorGlow from './components/CursorGlow';
import Experience from './components/Experience';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import RecruiterPitchModal from './components/RecruiterPitchModal';
import ScrollProgress from './components/ScrollProgress';
import Skills from './components/Skills';
import ThreeBackground from './components/ThreeBackground';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isLight, toggleTheme } = useTheme();
  const [pitchOpen, setPitchOpen] = useState(false);

  useScrollReveal();

  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <ThreeBackground />

      <div className="relative z-10">
        <Navbar
          isLight={isLight}
          onToggleTheme={toggleTheme}
          onOpenPitch={() => setPitchOpen(true)}
        />

        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
        </main>

        <Contact />
      </div>

      <RecruiterPitchModal isOpen={pitchOpen} onClose={() => setPitchOpen(false)} />
    </>
  );
}
