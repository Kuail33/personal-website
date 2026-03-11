import React from 'react';
import { motion } from 'motion/react';

interface LinksContentProps {
  isDarkMode: boolean;
}

export const LinksContent: React.FC<LinksContentProps> = ({ isDarkMode }) => {
  const iconStyle = { filter: isDarkMode ? 'invert(1)' : 'none' };
  const links = [
    { id: 'github', icon: <img src="/icons/github.svg" alt="github" className="w-9 h-9 object-contain opacity-60 
      group-hover:opacity-100 transition-opacity" 
      style={iconStyle} />, url: 'https://github.com/Kuail33' },
    { id: 'x', icon: <img src="/icons/X.svg" alt="x" className="w-7 h-7 object-contain opacity-60 
      group-hover:opacity-100 transition-opacity" 
      style={iconStyle} />, url: 'https://x.com/shege_0?s=21' },
    { id: 'linkedin', icon: <img src="/icons/linkedin.svg" alt="linkedin" className="w-8 h-8 object-contain opacity-60 
      group-hover:opacity-100 transition-opacity" 
      style={iconStyle} />, url: 'https://www.linkedin.com/in/khánh-lã'},
  ];

  return (
    <div className="p-5 md:p-12 flex flex-col items-center justify-center space-y-12">
      <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-15">
        {links.map((link) => (
          <motion.a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex md:flex-col items-center gap-6 md:gap-0 p-4 md:p-0 rounded-xl md:rounded-none bg-text/5 md:bg-transparent
            hover:bg-text/10 md:hover:bg-transparent transition-all group"
            >
            <div className="w-[60px] h-[60px] flex items-center justify-center rounded-xl bg-text/8 
            transition-all duration-300 group-hover:scale-110
            group-hover:drop-shadow-md text-text group-hover:text-accent">
              {link.icon}
            </div>

          </motion.a>
        ))}
      </div>
      
    </div>
  );
};
