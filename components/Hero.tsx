
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal text-cream">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-transparent to-charcoal z-10"></div>
        <img 
          src="https://i.imgur.com/VSQHehx.jpeg" 
          alt="Jorge Nunez - One Godly Prodigy"
          className="w-full h-full object-cover opacity-30 scale-105"
        />
        {/* Animated Orbs */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-gold/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-sky/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center justify-center fade-in pt-12">
        <div className="mb-6 animate-float">
          <img 
            src="https://i.imgur.com/KuxkzmD.jpeg" 
            alt="One Godly Prodigy Logo Large" 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-gold/20 shadow-2xl mx-auto object-cover"
          />
        </div>
        
        <h2 className="text-gold tracking-[0.4em] font-bold text-[10px] md:text-xs mb-4 uppercase opacity-80">
          Jorge Nunez Presents
        </h2>
        
        <h1 className="text-5xl md:text-8xl font-display font-extrabold mb-6 leading-none tracking-tighter text-gradient">
          ONE GODLY <br /> PRODIGY
        </h1>
        
        <p className="text-base md:text-xl text-muted max-w-xl mx-auto font-medium mb-10 leading-relaxed px-4">
          &ldquo;Music Changed My Life. God Changed My Soul.&rdquo;
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center w-full max-w-[280px] md:max-w-none">
          <a 
            href="#story" 
            className="w-full md:w-auto px-12 py-4 border border-gold/40 hover:border-gold hover:bg-gold/10 rounded-full transition-all text-xs font-bold tracking-widest text-gold hover:text-cream shadow-[0_0_15px_rgba(255,215,0,0.05)]"
          >
            MY STORY
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20 hover:opacity-100 transition-opacity">
        <span className="text-[8px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent"></div>
      </div>
    </div>
  );
};
