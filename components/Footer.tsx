
import React from 'react';
import { TvMinimalPlay, Video, Music, Apple } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="connect" className="bg-charcoal border-t border-white/5 py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-24">
          
          <div className="max-w-md">
            <div className="flex items-center gap-3.5 mb-6">
              <img 
                src="https://i.imgur.com/KuxkzmD.jpeg" 
                alt="Footer Logo" 
                className="w-12 h-12 rounded-xl object-cover ring-1 ring-white/10 shadow-xl"
              />
              <h2 className="text-xl md:text-2xl font-display font-black text-cream tracking-tighter">ONE GODLY <br/> PRODIGY</h2>
            </div>
            <p className="text-muted text-base mb-10 leading-relaxed font-medium">
              Based in Gainesville, FL. Spreading the message through sound and soul. Join the journey and witness the power of a changed life.
            </p>
            <div className="space-y-2.5">
              <p className="text-muted text-[10px] font-black uppercase tracking-[0.2em]">Bookings & Connect</p>
              <a href="mailto:Onegodlyprodigyofficial@gmail.com" className="text-xl md:text-2xl font-display font-extrabold text-gold hover:text-white transition-colors block break-all">
                Onegodlyprodigyofficial@gmail.com
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-12 md:gap-20">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted/60 mb-6">Socials</h4>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://www.youtube.com/@OneGodlyProdigy" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-cream hover:text-[#FF0000] hover:border-[#FF0000]/30 hover:bg-[#FF0000]/5 transition-all"
                  title="YouTube"
                >
                  <TvMinimalPlay className="w-5 h-5 animate-pulse-slow" strokeWidth={2.75} />
                </a>
                <a 
                  href="https://www.tiktok.com/@one.godly.prodigy?_r=1&_t=ZP-93SSxF3ry3C" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-cream hover:text-[#00f2fe] hover:border-[#00f2fe]/30 hover:bg-[#00f2fe]/5 transition-all"
                  title="TikTok"
                >
                  <Video className="w-5 h-5" strokeWidth={2.75} />
                </a>
                <a 
                  href="#" 
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-cream/40 cursor-not-allowed hover:bg-white/5 transition-all"
                  title="Spotify (Coming Soon)"
                >
                  <Music className="w-5 h-5" strokeWidth={2.75} />
                </a>
                <a 
                  href="#" 
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-cream/40 cursor-not-allowed hover:bg-white/5 transition-all"
                  title="Apple Music (Coming Soon)"
                >
                  <Apple className="w-5 h-5" strokeWidth={2.75} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted/60 mb-6">Site</h4>
              <ul className="space-y-4 font-bold text-sm">
                <li><a href="#home" className="text-cream hover:text-gold transition-colors">Home</a></li>
                <li><a href="#story" className="text-cream hover:text-gold transition-colors">Story</a></li>
                <li><a href="#music" className="text-cream hover:text-gold transition-colors">Sound</a></li>
                <li><a href="#mission" className="text-cream hover:text-gold transition-colors">Purpose</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-black tracking-[0.2em] uppercase text-muted/50">
          <p>© {new Date().getFullYear()} ONE GODLY PRODIGY. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-cream transition-colors">Privacy</a>
            <a href="#" className="hover:text-cream transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
