
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Music } from './components/Music';
import { Inspirations } from './components/Inspirations';
import { Message } from './components/Message';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-gold/30">
      <Header isScrolled={isScrolled} />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="story">
          <Story />
        </section>
        <section id="music">
          <Music />
        </section>
        <section id="inspirations">
          <Inspirations />
        </section>
        <section id="mission">
          <Message />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
