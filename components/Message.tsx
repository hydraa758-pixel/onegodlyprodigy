
import React from 'react';

export const Message: React.FC = () => {
  return (
    <div className="py-24 md:py-32 bg-charcoal relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-display font-black text-cream whitespace-nowrap">
           PRODIGY • PRODIGY • PRODIGY
        </div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-gold uppercase tracking-[0.4em] text-[10px] font-black mb-8 opacity-70">The Purpose</h3>
          
          <div className="space-y-10">
            <blockquote className="text-2xl md:text-4xl font-display font-bold italic text-cream leading-snug">
              “I make music for people who want real feelings without losing their soul.”
            </blockquote>
            
            <div className="grid md:grid-cols-3 gap-6 pt-10 border-t border-white/5">
              <div className="space-y-2">
                <div className="text-sky font-bold text-sm tracking-widest uppercase">Clean Music</div>
                <p className="text-muted text-[11px] leading-relaxed">Artistry that respects the listener and honors the Word.</p>
              </div>
              <div className="space-y-2">
                <div className="text-sky font-bold text-sm tracking-widest uppercase">Healing Sound</div>
                <p className="text-muted text-[11px] leading-relaxed">Every frequency designed to provide peace and restoration.</p>
              </div>
              <div className="space-y-2">
                <div className="text-sky font-bold text-sm tracking-widest uppercase">Faith Rooted</div>
                <p className="text-muted text-[11px] leading-relaxed">Creative expression driven by the truth of a renewed life.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
