import './App.css';
import { useEffect, useRef, useState } from 'react';
import CodeWave from './components/CodeWave';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HeroName from './components/HeroName';

const sectionIds = ['home', 'work', 'about', 'skills', 'contact'];

function App() {
  const headerRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');

  const [heroReplay, setHeroReplay] = useState(0);
  const [workWaveReplay, setWorkWaveReplay] = useState(0);
  const [aboutWaveReplay, setAboutWaveReplay] = useState(0);

  useEffect(() => {
    const header = headerRef.current;
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    let frame;

    function updateActiveSection() {
      frame = undefined;
      const readingLine = header.getBoundingClientRect().bottom + 16;
      const currentSection = sections.findLast(
        (section) => section.getBoundingClientRect().top <= readingLine
      );

      const atPageEnd = window.scrollY > 0
        && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

      setActiveSection(atPageEnd ? 'contact' : (currentSection?.id ?? 'home'));
    }

    function scheduleUpdate() {
      if (frame === undefined) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, []);

  function handleWorkClick() {
    if (window.location.hash === "#work") {
      setWorkWaveReplay((count) => count + 1);
    }
  }

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <nav className="hero-nav" aria-label="Portfolio sections">
          <a
            className="hero-nav-brand"
            href="#home"
            aria-label="Home"
            aria-current={activeSection === 'home' ? 'location' : undefined}
            onClick={() => setHeroReplay(count => count + 1)}
          >
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} width="30" height="30" alt="" />
          </a>
          <div className="hero-nav-links">
            <a href="#work" aria-current={activeSection === 'work' ? 'location' : undefined} onClick={handleWorkClick}>
              Work
            </a>
            <a
              href="#about"
              aria-current={activeSection === 'about' ? 'location' : undefined}
              onClick={() => setAboutWaveReplay(count => count + 1)}
            >
              About
            </a>
            <a href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className='hero-section' id="home">
          <div className="hero-text" key={`hero-text-${heroReplay}`}>
            <p className="hero-greeting">HELLO, I'M</p>
            <HeroName />

            <h2 className="hero-role">Full Stack Developer</h2>

            <p className="hero-description">
              Creating with purpose. Building with curiosity.
            </p>
          </div>
        
          <div className="hero" key={`hero-wave-${heroReplay}`}>
          <CodeWave />
          </div>
        </section>

        <Projects waveReplay={workWaveReplay} />
        <About waveReplay={aboutWaveReplay} />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App
