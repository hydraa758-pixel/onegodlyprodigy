
import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center pt-4 md:pt-6 px-4 md:px-6 pointer-events-none`}
    >
      <div className={`container max-w-5xl mx-auto flex justify-between items-center px-5 py-2.5 rounded-full transition-all duration-500 pointer-events-auto ${
        isScrolled ? 'glass shadow-xl scale-95' : 'bg-transparent'
      }`}>
        <a href="#home" className="flex items-center gap-2.5 group">
          <img 
            src="https://i.imgur.com/KuxkzmD.jpeg" 
            alt="One Godly Prodigy Logo" 
            className="w-8 h-8 rounded-full object-cover ring-1 ring-white/10 group-hover:ring-gold transition-all"
          />
          <span className="text-sm font-display font-bold tracking-tight text-cream">
            ONE GODLY PRODIGY
          </span>
        </a>
        
        <nav className="hidden md:flex space-x-6 items-center">
          <a href="#story" className="text-[10px] font-bold tracking-[0.2em] text-muted hover:text-gold transition-colors">STORY</a>
          <a href="#music" className="text-[10px] font-bold tracking-[0.2em] text-muted hover:text-gold transition-colors">SOUND</a>
          <a href="#connect" className="px-5 py-2 bg-cream text-charcoal text-[10px] font-bold tracking-widest rounded-full hover:bg-gold transition-all">CONNECT</a>
        </nav>

        <div className="md:hidden">
          <button className="text-cream p-1.5 glass rounded-full">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
             </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
