
import React from 'react';

export const Story: React.FC = () => {
  return (
    <div className="py-24 md:py-32 bg-deep border-y border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
          <div className="w-full lg:w-1/2 relative">
             <div className="absolute -top-10 -left-10 w-48 h-48 bg-gold/5 rounded-full -z-10 blur-[60px]"></div>
             <div className="relative rounded-2xl overflow-hidden shadow-2xl">
               <img 
                 src="https://i.imgur.com/VSQHehx.jpeg" 
                 alt="Jorge Nunez - One Godly Prodigy Portrait"
                 className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-1000"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60"></div>
             </div>
             <div className="absolute -bottom-8 -right-4 p-6 md:p-8 glass rounded-2xl hidden md:block max-w-xs border-gold/20">
               <p className="font-display font-bold italic text-xl md:text-2xl leading-tight text-gold">“I&rsquo;m not perfect — I&rsquo;m changed.”</p>
             </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h3 className="text-gold uppercase tracking-[0.4em] text-[10px] font-black mb-5">The Testimony</h3>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-cream mb-8 tracking-tighter leading-tight">From Broken <br className="hidden md:block" /> to Redeemed</h2>
            
            <div className="space-y-6 text-muted leading-relaxed text-base md:text-lg">
              <p>
                Jorge Nunez, the soul behind <strong className="text-cream">ONE GODLY PRODIGY</strong>, doesn&rsquo;t just perform—he shares a lifeline. Based in Gainesville, Florida, his journey is a radical testament to the power of transformation.
              </p>
              <p>
                Having navigated addiction, mental health struggles, and the weight of past mistakes, Jorge encountered a grace that redefined his future.
              </p>
              <p>
                Today, his music serves as a beacon for those still in the shadows. Through raw storytelling and spirit-filled melodies, he proves that no past is too heavy to be redeemed.
              </p>
              <div className="pt-6 flex items-center gap-4">
                <div className="w-10 h-[1px] bg-gold/50"></div>
                <p className="text-cream/80 font-bold tracking-widest text-[10px] uppercase">Vocalist · Songwriter · Believer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
