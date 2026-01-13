
import React from 'react';
import { Page } from '../types';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with lush gradient overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=1920')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F0D]/90 via-[#062C22]/60 to-[#0A0F0D]/90"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl animate-sublime">
        <div className="mb-8 inline-block px-4 py-1 border-t border-b border-[#D4AF37]/40">
          <span className="text-white/60 font-sans uppercase tracking-[0.6em] text-[10px]">
            L'excellence depuis 2012
          </span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-display text-white leading-tight mb-8">
          Sublimez <br />
          <span className="italic font-light gold-gradient">votre Aura</span>
        </h1>
        
        <p className="text-[#FDF5E6]/80 text-sm md:text-lg font-light tracking-[0.1em] max-w-2xl mx-auto mb-12 leading-relaxed italic">
          Des créations nées de l'harmonie parfaite entre la terre et les étoiles. 
          Chaque pièce est un poème de lumière à porter.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
          <button 
            onClick={() => onNavigate(Page.COLLECTIONS)}
            className="w-full sm:w-auto px-12 py-5 bg-[#D4AF37] text-[#0A0F0D] font-sans text-xs uppercase tracking-[0.3em] hover:bg-[#F4EBD0] transition-all duration-700 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Découvrir l'Orfèvrerie
          </button>
          <button 
            onClick={() => onNavigate(Page.ABOUT)}
            className="w-full sm:w-auto px-12 py-5 gold-border text-[#D4AF37] font-sans text-xs uppercase tracking-[0.3em] hover:bg-[#D4AF37]/10 transition-all duration-700"
          >
            Notre Héritage
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-10 hidden lg:block">
        <p className="text-[#D4AF37]/40 text-[9px] uppercase tracking-[0.5em] rotate-90 origin-left">
          Collection Hiver 2025
        </p>
      </div>
    </div>
  );
};

export default Hero;
