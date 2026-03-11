import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSound } from '../context/SoundContext';
import { ChevronDown } from 'lucide-react';

interface WindowProps {
  title: string;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
  isPopup?: boolean;
  initialX?: number;
  initialY?: number;
}

export const Window: React.FC<WindowProps> = ({ 
  title, 
  onClose, 
  children, 
  className = '', 
  isPopup = false,
  initialX = 0,
  initialY = 0
}) => {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const titleBarRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSound();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isPopup && !isMobile && titleBarRef.current && titleBarRef.current.contains(e.target as Node)) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
      e.preventDefault();
    }
  };

  const handleClose = () => {
    if (onClose) {
      playSound('/sounds/close.mp3');
      onClose();
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && !isMobile) {
        setPosition({
          x: e.clientX - dragStart.x,
          y: e.clientY - dragStart.y,
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragStart, isMobile]);

  const windowStyle = (isPopup && !isMobile) ? {
    position: 'fixed' as const,
    left: `${position.x}px`,
    top: `${position.y}px`,
  } : isPopup && isMobile ? {
    position: 'fixed' as const,
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxHeight: '85vh',
    borderRadius: '20px 20px 0 0',
  } : {};

  const motionProps = isPopup && isMobile ? {
    initial: { y: '100%' },
    animate: { y: 0 },
    exit: { y: '100%' },
    transition: { duration: 0.28, ease: [0.25, 0.1, 0.25, 1.0] }
  } : {
    initial: isPopup ? { opacity: 0, scale: 0.95 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: isPopup ? { opacity: 0, scale: 0.97 } : { opacity: 0, y: 8 },
    transition: isPopup ? {
      duration: 0.18,
      ease: [0.25, 0.1, 0.25, 1.0],
    } : {
      duration: 0.12,
      ease: "easeOut"
    }
  };

  return (
    <motion.div
      {...motionProps}
      className={`bg-window-bg shadow-2xl overflow-hidden border-[3px] border-[#6b7280] flex flex-col ${className} ${isPopup && isMobile ? '' : 'rounded-xl'}`}
      style={{ 
        minWidth: isPopup && !isMobile ? '320px' : !isPopup ? '400px' : 'auto',
        ...windowStyle,
        zIndex: isPopup ? 100 : 10
      }}
    >
      {/* Title Bar */}
      <div 
        ref={titleBarRef}
        onMouseDown={handleMouseDown}
        className={`bg-[#3a3a3a] h-16 flex items-center justify-between px-8 shrink-0 select-none ${isPopup && !isMobile ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        <div className="flex items-center">
          <span className="text-2xl font-mono lowercase tracking-widest text-white/90">
            {title}
          </span>
        </div>
        
        {onClose && (
          <button
            onClick={handleClose}
            className="text-white/50 hover:text-white transition-colors cursor-pointer font-mono tracking-widest text-lg leading-none flex items-center justify-center"
          >
            {isMobile && isPopup ? <ChevronDown size={24} /> : '[x]'}
          </button>
        )}
      </div>
      
      {/* Content Area */}
      <div className="flex-1 overflow-auto custom-scrollbar bg-window-bg">
        {children}
      </div>
    </motion.div>
  );
};
