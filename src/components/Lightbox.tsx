import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Artwork } from '../types';
import { useSound } from '../context/SoundContext';

interface LightboxProps {
  artwork: Artwork | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ artwork, onClose }) => {
  const { playSound } = useSound();
  if (!artwork) return null;

  const handleClose = () => {
    playSound('/sounds/close.mp3');
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-titlebar/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
        onClick={handleClose}
      >
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-[110]"
          aria-label="Close lightbox"
        >
          <X size={32} />
        </button>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="max-w-6xl w-full bg-window-bg rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-titlebar/10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image Section */}
          <div className="md:flex-1 bg-black/5 flex items-center justify-center p-4 min-h-[300px] md:min-h-[500px]">
            <img
              src={artwork.imageUrl}
              alt={artwork.title}
              className="max-h-[80vh] w-auto object-contain shadow-lg rounded-sm"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Info Section */}
          <div className="md:w-80 p-8 flex flex-col justify-center bg-window-bg">
            <h2 className="text-3xl font-bold text-accent mb-2">{artwork.title}</h2>
            <p className="text-secondary font-semibold italic mb-6 text-sm">{artwork.materials}</p>
            
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted">Description</h3>
              <p className="text-text/70 leading-relaxed">{artwork.description}</p>
            </div>
            
            <div className="mt-auto pt-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent/40">
                Artwork by Khanh
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
