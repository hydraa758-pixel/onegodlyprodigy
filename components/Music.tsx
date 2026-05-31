
import React from 'react';

export const Music: React.FC = () => {
  const genres = [
    "Pop", "Hip Hop", "R&B & Soul", "Christian & Gospel", "Afro", "Trap"
  ];

  return (
    <div className="py-24 md:py-32 bg-charcoal text-cream overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h3 className="text-sky uppercase tracking-[0.4em] text-[10px] font-black mb-4">The Sound</h3>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter leading-tight">Fusion of <br/> Spirit & Rhythm</h2>
          </div>
          <p className="text-muted max-w-xs text-sm md:text-base font-medium leading-relaxed">
            Honest lyricism meets high-tier production. ONE GODLY PRODIGY blurs boundaries to reach every heart.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-24">
          {genres.map((genre, idx) => (
            <div 
              key={idx} 
              className="px-4 py-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold/20 transition-all text-center group cursor-pointer"
            >
              <span className="block text-[9px] font-black tracking-[0.2em] uppercase text-muted group-hover:text-gold transition-colors">{genre}</span>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="group bg-white/[0.01] rounded-[32px] p-10 border border-white/5 hover:border-gold/10 transition-all relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-gold/5 rounded-full blur-3xl transition-colors"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h4 className="text-2xl font-display font-bold mb-4 tracking-tight">The Vocalist</h4>
              <p className="text-muted leading-relaxed text-sm md:text-base font-medium">
                With a versatile range and deep emotional resonance, Jorge&rsquo;s voice carries the weight of history and the lightness of hope.
              </p>
            </div>
          </div>
          
          <div className="group bg-white/[0.01] rounded-[32px] p-10 border border-white/5 hover:border-sky/10 transition-all relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-sky/5 rounded-full blur-3xl transition-colors"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-sky/10 rounded-xl flex items-center justify-center text-sky mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h4 className="text-2xl font-display font-bold mb-4 tracking-tight">The Songwriter</h4>
              <p className="text-muted leading-relaxed text-sm md:text-base font-medium">
                Every line is a testimony. Crafting vulnerable, victorious stories that ensure the message of faith is felt in every beat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
