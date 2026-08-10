import React from 'react';
import { ARTWORKS } from '../constants';
import { Artwork } from '../types';

interface WorkContentProps {
  onArtworkClick: (artwork: Artwork) => void;
}

export const WorkContent: React.FC<WorkContentProps> = ({ onArtworkClick }) => {
const SkillTag = ({ children }: { children: React.ReactNode }) => (
    <span className="px-3 py-1.5 md:px-[14px] md:py-[6px] rounded-[8px] md:rounded-[10px] border border-accent/15 md:border-[1.5px] md:border-text/15 
    bg-accent/5 md:bg-text/5 text-xs md:text-[0.8rem] font-normal md:font-medium md:tracking-[0.02em] text-text/70 shadow-sm hover:shadow-md 
    hover:border-accent/30 md:hover:border-text/30 transition-all cursor-default">
      {children}
    </span>
  );

  return (
    <div className="p-8 space-y-12">
      {/* Banner */}
      <div className="p-4 md:p-0 rounded-[10px] md:rounded-none bg-accent/6 md:bg-transparent border border-accent/10 md:border-0 
      space-y-1 md:space-y-2 md:text-left">
          <p className="text-text text-lg font-medium">
          Accepting work offers via my{' '}
          <a href="mailto:khanh.ltn7@gmail.com" className="text-accent font-bold hover:text-highlight 
          transition-colors underline decoration-accent/30">
            work email!
          </a>
        </p>
        <p className="text-text/70 font-sans font-normal">
          I do illustration, character design, digital art, and web development :)
        </p>
      </div>

      {/* Tools & Development */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-xl font-bold uppercase tracking-[0.1em] text-text mb-4"> 
            Tools
          </h3>
          <div className="flex flex-wrap gap-2">
            <SkillTag> Procreate </SkillTag>
            <SkillTag> Photoshop </SkillTag>
            <SkillTag> Figma </SkillTag>
            <SkillTag> JupyterLab </SkillTag>

          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold uppercase tracking-[0.1em] text-text mb-4">
            Development
          </h3>

          <div className="flex flex-wrap gap-2">
            <SkillTag> Java </SkillTag>
            <SkillTag> Python </SkillTag>
            <SkillTag> TypeScript </SkillTag>
            <SkillTag> HTML/CSS</SkillTag>
            <SkillTag> React.js </SkillTag>
            <SkillTag> Next.js </SkillTag>
            <SkillTag> LaTex </SkillTag>
          </div>
        </div>
      </div>

      {/* Illustration Grid */}
      <div>
        <h3 className="text-2xl font-bold uppercase tracking-[0.1em] text-text mb-6 border-b border-text/10 pb-2">
          Illustration
        </h3>

        <div className="space-y-3">
          {/* Landscape — full-width rows */}
          {/* Brokeback */}
          <div
            onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'brokeback')!)}
            className="w-full group relative bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
            style={{ height: '220px' }}
          >
            <img src="/arts/brokeback.PNG" alt="Dust N' Sun" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1"> Ennis & Jack </span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital, Procreate</span>
            </div>
          </div>

          {/* The Tarot Club */}
          <div
            onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'the-tarot-club')!)}
            className="w-full group relative bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
            style={{ height: '280px', width: '600px' }}
          >
            <img src="/arts/tarot-club.JPG" alt="The Tarot Club" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1">The Tarot Club</span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital, Photoshop + Procreate</span>
            </div>
          </div>

          {/* Portrait — 3 side by side */}
          <div className="grid grid-cols-3 gap-3">
            {/* Mecidi */}
            <div
              onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'mecidi')!)}
              className="aspect-square group relative bg-text/5 rounded-lg overflow-hidden cursor-pointer 
              border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
            >
              <img src="/arts/medici.jpg" alt='Mecidi' className="w-full h-full 
              object-cover object-[20%_10%] scale-110 
              transition-transform duration-500 group-hover:scale-115" 
              referrerPolicy="no-referrer" />

              <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center 
              justify-center p-4 text-center">
                <span className="text-white font-bold text-sm mb-1"> 
                  Mecidi
                </span>

                <span className="text-white/70 text-[10px] uppercase tracking-widest">
                Digital, Procreate
                </span>

              </div>
            </div>

            {/* Chunli */}
            <div 
              onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'game')!)}
              className="aspect-square group relative bg-text/5 rounded-lg overflow-hidden cursor-pointer 
              border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
            >

              <img src="/arts/game.JPG" 
              alt="Chunli" 
              className="w-full h-full object-cover object-[90%_70%] scale-170 origin-top transition-transform duration-500 group-hover:scale-175" 
              referrerPolicy="no-referrer" />

              <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col 
              items-center justify-center p-4 text-center">

                <span className="text-white font-bold text-sm mb-1">
                  Chunli
                </span>

                <span className="text-white/70 text-[10px] uppercase tracking-widest">
                Digital, Procreate
                </span>

              </div>
            </div>

            {/* Merlin */}
            <div
              onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'merlin')!)}
              className="aspect-square group relative bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
            >
              <img src="/arts/merlin.jpg" alt="Merlin" 
              className="w-full h-full object-cover scale-200 object-[100%_0%] origin-right transition-transform duration-500 
              group-hover:scale-205" referrerPolicy="no-referrer" />
              
              <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity 
              flex flex-col items-center justify-center p-4 text-center">

                <span className="text-white font-bold text-sm mb-1">
                  Merlin
                </span>

                <span className="text-white/70 text-[10px] uppercase tracking-widest">
                Digital, Procreate
                </span>
              </div>
            </div>
          </div>

          {/* Original Character */}
          <div
            onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'oc')!)}
            className="w-full group relative bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 
            hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
            style={{ height: '280px', width: '600px', marginLeft: 'auto' }}
          >
            <img src="/arts/oc.JPG" alt="Original Character" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1">
                Original Character
              </span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital, Procreate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Commision Grid */}
      <div>
        <h3 className="text-2xl font-bold uppercase tracking-[0.1em] text-text mb-6 border-b border-text/10 pb-2">
        Commissions
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {/* com-1 */}
          <div
            onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'com-1')!)}
            className="group relative aspect-square bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
          >
            <img src="/arts/com-1.jpeg" alt="Commission" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1">Commission</span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital</span>
            </div>
          </div>

          {/* central */}
          <div className="group relative aspect-square bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md">
            <img src="/arts/central.jpg" alt="Central" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1">Central</span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital</span>
            </div>
          </div>

          {/* com-2 */}
          <div
            onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'com-2')!)}
            className="group relative aspect-square bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
          >
            <img src="/arts/com-2.jpeg" alt="Commission" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1">Commission</span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital</span>
            </div>
          </div>

          {/* north */}
          <div className="group relative aspect-square bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md">
            <img src="/arts/north.png" alt="North" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1">North</span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital</span>
            </div>
          </div>

          {/* com-3 */}
          <div
            onClick={() => onArtworkClick(ARTWORKS.find(a => a.id === 'com-3')!)}
            className="group relative aspect-square bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
          >
            <img src="/arts/com-3.png" alt="Commission" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1">Commission</span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest">Digital</span>
            </div>
          </div>
          

          {/* south */}
          <div className="group relative aspect-square bg-text/5 rounded-lg overflow-hidden cursor-pointer border border-text/5 hover:border-accent/30 transition-all shadow-sm hover:shadow-md">
            <img src="/arts/south.png" alt="South" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
              <span className="text-white font-bold text-sm mb-1"> South </span>
              <span className="text-white/70 text-[10px] uppercase tracking-widest"> Digital, Procreate </span>
            </div>
          </div>
        </div>
      </div>


      {/* Other Dev Projects */}
      <div className="pt-8 border-t border-text/10 space-y-2">
        <h3 className="text-text text-lg font-medium">
          Other dev projects:
        </h3>
        <ul className="space-y-1 text-muted font-normal">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted/40" />
            This website!
          </li>

          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted/40" />
            monet - digital forensic app
          </li>

           <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted/40" />
            cookie eater - chrome extension to detect cookies
          </li>
        </ul>
        <p className="text-text">
          See more on{' '}
      
          <a 
            href="https://github.com/Kuail33" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-accent font-bold hover:text-highlight transition-colors underline decoration-accent/30"
          >
            Github
          </a>
        </p>
      </div>

    </div>
  );
};
