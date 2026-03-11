import React from 'react';
import { motion } from 'motion/react';

interface StickerIconProps {
  type: 'about' | 'links' | 'work' | 'contact';
  active?: boolean;
}

export const StickerIcon: React.FC<StickerIconProps> = ({ type, active = false }) => {
  const getIconPath = () => {
    switch (type) {
      case 'about': return '/icons/about.svg';
      case 'links': return '/icons/links.svg';
      case 'work': return '/icons/work.svg';
      case 'contact': return '/icons/contact.svg';
    }
  };

  return (
    <motion.div 
      className={`relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 transition-all duration-300 ${
        active 
          ? 'scale-110 drop-shadow-lg' 
          : 'group-hover:scale-110 group-hover:drop-shadow-md'
      }`}
    >
      <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
        <img 
          src={getIconPath()}
          alt={`${type} icon`}
          className={`nav-icon w-full h-full object-contain transition-all duration-300 ${
            active ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
          }`}
          style={type === 'about' ? { transform: 'scale(1.10)' } : undefined}
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  );
};
