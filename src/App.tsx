import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Window } from './components/Window';
import { AboutContent } from './components/AboutContent';
import { WorkContent } from './components/WorkContent';
import { LinksContent } from './components/LinksContent';
import { ContactContent } from './components/ContactContent';
import { Lightbox } from './components/Lightbox';
import { StickerIcon } from './components/StickerIcon';
import { Section, Artwork } from './types';
import { useSound } from './context/SoundContext';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>(null);
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { isMuted, toggleMute, playSound } = useSound();
  const bgMusicRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (bgMusicRef.current) {
      bgMusicRef.current.volume = 0.3; 
      bgMusicRef.current.muted = isMuted;
      
      // Force play when unmuted or loaded (browser might still block until first click)
      if (!isMuted) {
        bgMusicRef.current.play().catch((err) => console.log("Autoplay blocked until user clicks:", err));
      }
    }
  }, [isMuted]);

  // Global click listener to kickstart audio on the very first click anywhere
  useEffect(() => {
    const handleFirstClick = () => {
      if (bgMusicRef.current && !isMuted) {
        bgMusicRef.current.play().catch(() => {});
      }
      document.removeEventListener('click', handleFirstClick);
    };
    document.addEventListener('click', handleFirstClick);
    return () => document.removeEventListener('click', handleFirstClick);
  }, [isMuted]);

  useEffect(() => {
    if (isDarkMode) {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  const navItems: { id: Section; label: string }[] = [
    { id: 'about', label: 'about' },
    { id: 'links', label: 'links' },
    { id: 'work', label: 'work' },
    { id: 'contact', label: 'contact' },
  ];

  const toggleSection = (section: Section) => {
    if (activeSection !== section) {
      playSound('/sounds/open.mp3');
    }
    setActiveSection(activeSection === section ? null : section);
  };

  const handleNavClick = (section: Section) => {
    toggleSection(section);
  };

  const handleArtworkClick = (artwork: Artwork) => {
    playSound('/sounds/open.mp3');
    setSelectedArtwork(artwork);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden selection:bg-accent/20 selection:text-accent">
      

      {/* Vinyl Background Decoration */}
      <div className="fixed pointer-events-none z-0"
        style={{
          bottom: '-50%',
          left: '-20%',
          width: '850px',
          height: '850px',
        }}
      >
        <img
          src="/vinyl.svg"
          alt=""
          className="w-full h-full object-contain opacity-50 nav-icon"
          style={{
            animation: 'vinyl-spin 18s linear infinite',
            animationPlayState: isMuted ? 'paused' : 'running',
            filter: isDarkMode ? 'grayscale(100%) invert(1)' : 'grayscale(100%)'
          }}
        />
      </div>

      {/* Top Left Page Controls */}
      <div className="absolute top-2 left-8 flex flex-row items-center gap-0 z-50">
        {/* Cat Mascot */}
        <div className="w-[52px] h-[52px] flex items-center justify-center hover-bounce pointer-events-auto">
          <img
            src={isDarkMode ? "/interx/cat-dark.svg" : "/interx/cat-light.svg"}
            alt="Cat Mascot"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          onMouseEnter={() => playSound('/sounds/hover.mp3', 0.2)}
          className="w-[60px] h-[60px] flex items-center justify-center hover:scale-110 transition-all cursor-pointer"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <img
            src={isDarkMode ? "/interx/dark.svg" : "/interx/light.svg"}
            alt="Theme toggle"
            className="w-6 h-6 object-contain"
            style={{ filter: isDarkMode ? 'invert(1)' : 'none' }}
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleMute}
          onMouseEnter={() => playSound('/sounds/hover.mp3', 0.2)}
          className="w-[52px] h-[52px] flex items-center justify-center hover:scale-110 transition-all cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
        >
          <img
            src={isMuted ? "/interx/play.svg" : "/interx/stop.svg"}
            alt="Sound toggle"
            className="w-6 h-6 object-contain"
            style={{ filter: isDarkMode ? 'invert(1)' : 'none' }}
            referrerPolicy="no-referrer"
          />
        </button>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 w-full max-w-4xl px-6 flex items-center justify-center">
        {/* Home Window */}
        <Window title="home" className="w-full">
          <div className="p-12 flex flex-col items-center text-center">
            <h1 className="text-[84px] font-normal -mb-2 text-text">
              hi! <span className="text-accent font-medium" style={{ color: isDarkMode ? '#ff3149' : undefined }}> i'm kai </span>
            </h1>
            <p className="font-mono text-lg text-muted font-normal mb-16">
              programmer & artist
            </p>

            <nav className="grid grid-cols-2 gap-6 md:flex md:flex-row md:gap-8 w-full justify-center">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => playSound('/sounds/hover.mp3', 0.2)}
                  className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-accent/5 hover:bg-accent/10 md:p-0 md:bg-transparent md:hover:bg-transparent md:gap-0 transition-all group"
                >
                  <StickerIcon type={item.id as any} active={activeSection === item.id} />
                  <span className={`text-lg -mt-4 font-mono font-bold lowercase transition-colors ${
                    activeSection === item.id 
                      ? (isDarkMode ? 'text-white' : 'text-black')
                      : (isDarkMode ? 'text-white/50 group-hover:text-white' : 'text-black/80 group-hover:text-black')
                  }`}>
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </Window>
      </main>

      {/* Popup Windows - Moved outside main to handle z-index correctly */}
      <AnimatePresence mode="wait">
        {activeSection && (
          <Window
            key={activeSection}
            title={activeSection}
            onClose={() => setActiveSection(null)}
            isPopup={true}
            initialX={16}
            initialY={16}
            className={`z-[100] w-full 
            ${activeSection === 'work' ? 'md:max-w-[780px]' : activeSection === 'links' ? 
              'md:max-w-lg' : 'md:max-w-2xl'} md:max-h-[80vh] shadow-2xl`}
          >
            {activeSection === 'about' && <AboutContent />}
            {activeSection === 'work' && <WorkContent onArtworkClick={handleArtworkClick} />}
            {activeSection === 'links' && <LinksContent isDarkMode={isDarkMode} />}
            {activeSection === 'contact' && <ContactContent />}
          </Window>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <Lightbox 
        artwork={selectedArtwork} 
        onClose={() => setSelectedArtwork(null)} 
      />

      {/* Background Music */}
      <audio ref={bgMusicRef} src="/music.mp3" autoPlay loop muted={isMuted} />
    </div>
  );
}
