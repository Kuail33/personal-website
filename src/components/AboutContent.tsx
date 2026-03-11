import React from 'react';

export const AboutContent: React.FC = () => {
  return (
    <div className="p-8 space-y-6">

      {/* Top Row — Avatar + Name side by side */}
      <div className="flex flex-row items-center gap-6">
        <div className="w-28 h-28 rounded-xl overflow-hidden shrink-0 border-2 border-text/10">
          <img
            src="/photos/avatar.png"
            alt="Khanh"
            className="w-full h-full object-cover"
          />

        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-4xl text-accent font-semibold"> Khanh La <span className="text-4xl text-accent font-normal"> (Kai) </span> </h2>
        
          {/* Bio */}
          <p className="text-text text-lg font-normal leading-relaxed">
            Hi! I'm kai, I does art, and I code as well!
          </p>
      
        </div>
      </div>


      {/* Hobbies */}
      <h3 className="text-2xl font-bold text-text mb-6 border-b border-text/10 pb-2 
      uppercase tracking-[0.1em]"> 
      
      HOBBIES 
      
      </h3>
      <ul className="space-y-2 text-muted font-normal">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted/40" />
            Programming fun projects!
          </li>

          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted/40" />
            Play video games
          </li>

          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted/40" />
            Drawing

            <a href="https://x.com/shege_0?s=21" 
            className="text-accent font-bold underline underline-offset-4 hover:text-highlight transition-colors">
              STUFF
            </a>
            and math
          </li>

          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted/40" />
            Hanging out with friends
          </li>

        </ul>
    </div>
  );
};
