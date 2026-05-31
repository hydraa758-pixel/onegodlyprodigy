
import React from 'react';

export const Inspirations: React.FC = () => {
  const influences = [
    {
      name: "Taylor Swift",
      impact: "Storytelling & Emotional Honesty",
      image: "https://picsum.photos/id/1025/400/400"
    },
    {
      name: "Lecrae",
      impact: "Faith-Driven Message & Excellence",
      image: "https://picsum.photos/id/1027/400/400"
    },
    {
      name: "Kevin Gates",
      impact: "Rawness, Hustle & Truth",
      image: "https://picsum.photos/id/1029/400/400"
    }
  ];

  return (
    <div className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-4">Inspired By</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal">Rooted in Authenticity</h2>
          </div>
          <p className="text-charcoal/60 md:max-w-xs italic">
            Influenced by the greats in storytelling, faith, and honesty — but driven by a unique call.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {influences.map((influence, idx) => (
            <div key={idx} className="group cursor-default">
              <div className="relative mb-6 overflow-hidden rounded-2xl aspect-square">
                <img 
                  src={influence.image} 
                  alt={influence.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-all"></div>
              </div>
              <h4 className="text-2xl font-serif font-bold text-charcoal mb-2">{influence.name}</h4>
              <p className="text-charcoal/50 text-sm tracking-wide uppercase font-bold">{influence.impact}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
