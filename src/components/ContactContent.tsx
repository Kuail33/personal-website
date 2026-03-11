import React from 'react';
import { Mail } from 'lucide-react';

export const ContactContent: React.FC = () => {
  return (
    <div className="p-15 flex flex-col items-center text-center space-y-2">
      <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center text-accent shadow-inner">
        <Mail size={32} strokeWidth={1.5} />
      </div>
      
      <h2 className="text-3xl font-bold text-text font-sans m-4 mb-1">
        looking to get in touch?
      </h2>
      
      <a 
        href="mailto:your@email.com" 
        className="text-xl font-medium text-accent hover:text-highlight transition-colors 
        underline decoration-accent/30 
        underline-offset-8"
      >
        khanh.ltn7@gmail.com
      </a>
      
      <p className="text-[15px] font-sans text-muted max-w-xs leading-relaxed mt-2">
        I usually respond within 2-3 business days. Looking forward to hearing from you!
      </p>
    </div>
  );
};
