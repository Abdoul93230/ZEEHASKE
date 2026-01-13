
import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onSearch: (query: string) => void;
  favoritesCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onSearch, favoritesCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      onNavigate(Page.COLLECTIONS);
      setIsSearchOpen(false);
    }
  };

  const quickLinks = ['Héritage', 'Diamants', 'Émeraudes', 'Bagues', 'Nouveautés'];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ${
        scrolled ? 'glass-effect h-16 border-b border-[#D4AF37]/20 shadow-2xl' : 'bg-transparent h-24'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <button className="md:hidden p-2 text-[#D4AF37]" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="cursor-pointer group flex items-center space-x-2" onClick={() => onNavigate(Page.HOME)}>
            <h1 className="text-xl md:text-3xl font-display tracking-[0.4em] font-light uppercase">
              Éclat <span className="gold-gradient">&</span> Pureté
            </h1>
          </div>

          <div className="hidden md:flex items-center space-x-12">
            {[
              { label: 'Accueil', page: Page.HOME },
              { label: 'Exposition', page: Page.COLLECTIONS },
              { label: 'La Maison', page: Page.ABOUT },
            ].map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-[10px] font-sans uppercase tracking-[0.4em] transition-all duration-700 hover:text-[#D4AF37] relative group ${
                  currentPage === item.page ? 'text-[#D4AF37]' : 'text-[#FDF5E6]/70'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-2 left-0 w-full h-px bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ${currentPage === item.page ? 'scale-x-100' : ''}`}></span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-8">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-[#D4AF37] hover:scale-110 transition-transform duration-500 p-2"
            >
              <Search size={22} strokeWidth={1.2} />
            </button>
            
            <div className="relative cursor-pointer group" onClick={() => onNavigate(Page.COLLECTIONS)}>
              <Heart size={22} className="text-[#D4AF37] group-hover:scale-110 transition-transform duration-500" strokeWidth={1.2} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#0A0F0D] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </div>
            
            <ShoppingBag size={22} className="text-[#D4AF37] cursor-pointer hover:scale-110 transition-transform duration-500" strokeWidth={1.2} />
          </div>
        </div>
      </nav>

      {/* Luxury Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] glass-effect flex flex-col animate-sublime overflow-hidden">
          <div className="flex justify-end p-10">
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="text-[#D4AF37] hover:rotate-90 transition-transform duration-500"
            >
              <X size={40} strokeWidth={1} />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 max-w-4xl mx-auto w-full space-y-20">
            <div className="space-y-8">
              <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.8em] text-center opacity-60">Quelle merveille cherchez-vous ?</p>
              <form onSubmit={handleSearchSubmit} className="relative">
                <input 
                  autoFocus
                  type="text"
                  placeholder="Bague, Diamant, Collier..."
                  className="w-full bg-transparent border-b-2 border-[#D4AF37]/30 py-8 text-4xl md:text-7xl font-display text-center text-[#FDF5E6] focus:outline-none focus:border-[#D4AF37] transition-all placeholder:text-white/10 italic"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-0 bottom-8 text-[#D4AF37] hover:translate-x-4 transition-transform duration-500">
                  <ArrowRight size={48} strokeWidth={1} />
                </button>
              </form>
            </div>

            <div className="space-y-12">
              <h4 className="text-center text-[11px] uppercase tracking-[0.5em] text-[#D4AF37]/50 font-bold">Inspirations du moment</h4>
              <div className="flex flex-wrap justify-center gap-6">
                {quickLinks.map(link => (
                  <button 
                    key={link}
                    onClick={() => { setSearchQuery(link); onSearch(link); onNavigate(Page.COLLECTIONS); setIsSearchOpen(false); }}
                    className="px-8 py-4 gold-border text-[10px] uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0A0F0D] transition-all duration-500 rounded-full"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="p-20 text-center opacity-10 pointer-events-none">
            <h2 className="text-[12rem] font-display uppercase tracking-tighter">Exploration</h2>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-effect fixed inset-0 z-[90] flex flex-col justify-center items-center space-y-12 animate-fadeIn">
          <button className="absolute top-10 right-10 text-[#D4AF37]" onClick={() => setIsOpen(false)}>
            <X size={32} />
          </button>
          {[
            { label: 'Accueil', page: Page.HOME },
            { label: 'Exposition', page: Page.COLLECTIONS },
            { label: 'La Maison', page: Page.ABOUT },
          ].map((item) => (
            <button
              key={item.page}
              onClick={() => { onNavigate(item.page); setIsOpen(false); }}
              className="text-2xl font-display uppercase tracking-[0.4em] text-white hover:text-[#D4AF37] transition-all"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default Navbar;
