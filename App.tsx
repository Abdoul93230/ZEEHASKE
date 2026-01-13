
import React, { useState, useEffect, useMemo } from 'react';
import { Page, Product } from './types';
import { MOCK_PRODUCTS, WHATSAPP_NUMBER, formatPrice } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import SizeGuide from './components/SizeGuide';
import { generateStorytelling, getAIPoeticHook } from './geminiService';
import { ArrowLeft, Share2, Heart, Sparkles, Diamond, MessageCircle, Mail, ShieldCheck, Globe, Star, Award, CheckCircle2, Search, X } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [aiStory, setAiStory] = useState<string | null>(null);
  const [poeticHook, setPoeticHook] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [email, setEmail] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load favorites from local storage
  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const newFavorites = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const viewProduct = async (product: Product) => {
    setSelectedProduct(product);
    setActiveImageIdx(0);
    setCurrentPage(Page.PRODUCT_DETAIL);
    window.scrollTo(0, 0);

    setIsLoadingAi(true);
    setAiStory(null);
    setPoeticHook(null);
    
    try {
        const [story, hook] = await Promise.all([
            generateStorytelling(product),
            getAIPoeticHook(product.name)
        ]);
        setAiStory(story);
        setPoeticHook(hook);
    } catch (e) {
        setAiStory(product.story);
    } finally {
        setIsLoadingAi(false);
    }
  };

  const contactWhatsApp = (product: Product) => {
    const message = encodeURIComponent(`Majesté, je souhaite acquérir la pièce "${product.name}" au tarif de ${formatPrice(product.price)}. Merci de m'indiquer la marche à suivre pour cette acquisition exclusive.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleShare = async (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    const shareUrl = window.location.origin + window.location.pathname;
    const shareData = {
      title: `Éclat & Pureté - ${product.name}`,
      text: `Découvrez cette pièce d'exception : ${product.name} chez Éclat & Pureté.`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareUrl);
        alert("Lien de la collection copié !");
      }
    } catch (err) {
      await navigator.clipboard.writeText(shareUrl);
    }
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.materials.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const renderHome = () => (
    <div className="space-y-40">
      <Hero onNavigate={handleNavigate} />
      
      <section className="px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-24 text-center">
          <Diamond className="text-[#D4AF37] mb-6 animate-pulse" size={32} strokeWidth={1} />
          <h2 className="font-display text-4xl md:text-7xl mb-8 tracking-tighter uppercase">L'Art de <span className="italic font-light gold-gradient">l'Unique</span></h2>
          <p className="text-[#FDF5E6]/40 text-[10px] uppercase tracking-[1em] mb-12">Chaque création est une odyssée</p>
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
          {MOCK_PRODUCTS.slice(0, 6).map(product => (
            <div key={product.id} className="relative group">
                {product.status && (
                    <span className="absolute top-4 left-4 z-10 glass-effect border border-[#D4AF37]/40 px-3 py-1 text-[8px] uppercase tracking-[0.2em] text-[#D4AF37]">
                        {product.status}
                    </span>
                )}
                <div className="absolute top-4 right-4 z-20 flex flex-col space-y-4 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <button 
                    onClick={(e) => toggleFavorite(product.id, e)}
                    className="p-3 glass-effect rounded-full border border-white/10 hover:border-[#D4AF37] transition-all backdrop-blur-md"
                  >
                    <Heart size={16} className={favorites.includes(product.id) ? "fill-[#D4AF37] text-[#D4AF37]" : "text-white"} />
                  </button>
                  <button 
                    onClick={(e) => handleShare(product, e)}
                    className="p-3 glass-effect rounded-full border border-white/10 hover:border-[#D4AF37] transition-all backdrop-blur-md"
                  >
                    <Share2 size={16} className="text-white" />
                  </button>
                </div>
                <ProductCard product={product} onClick={viewProduct} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#062C22]/10 py-40 border-y border-[#D4AF37]/5 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-24 text-center">
            <div className="space-y-8 group">
                <div className="w-20 h-20 mx-auto gold-border rounded-full flex items-center justify-center group-hover:bg-[#D4AF37] transition-all duration-1000">
                    <Award size={32} className="text-[#D4AF37] group-hover:text-[#0A0F0D] transition-colors" strokeWidth={1} />
                </div>
                <h3 className="font-display text-2xl uppercase tracking-widest gold-gradient">Excellence</h3>
                <p className="text-sm font-light text-white/40 leading-relaxed italic px-4">Expertise diamantaire de classe mondiale pour des pierres d'une pureté absolue.</p>
            </div>
            <div className="space-y-8 group">
                <div className="w-20 h-20 mx-auto gold-border rounded-full flex items-center justify-center group-hover:bg-[#D4AF37] transition-all duration-1000">
                    <Star size={32} className="text-[#D4AF37] group-hover:text-[#0A0F0D] transition-colors" strokeWidth={1} />
                </div>
                <h3 className="font-display text-2xl uppercase tracking-widest gold-gradient">Personnalité</h3>
                <p className="text-sm font-light text-white/40 leading-relaxed italic px-4">Co-créez votre légende. Nous donnons vie à vos rêves les plus audacieux.</p>
            </div>
            <div className="space-y-8 group">
                <div className="w-20 h-20 mx-auto gold-border rounded-full flex items-center justify-center group-hover:bg-[#D4AF37] transition-all duration-1000">
                    <Globe size={32} className="text-[#D4AF37] group-hover:text-[#0A0F0D] transition-colors" strokeWidth={1} />
                </div>
                <h3 className="font-display text-2xl uppercase tracking-widest gold-gradient">Prestige</h3>
                <p className="text-sm font-light text-white/40 leading-relaxed italic px-4">Une présence internationale discrète pour les collectionneurs les plus exigeants.</p>
            </div>
        </div>
      </section>
    </div>
  );

  const renderProductDetail = () => {
    if (!selectedProduct) return null;

    return (
      <div className="pt-40 pb-24 px-6 max-w-7xl mx-auto animate-sublime">
        <button 
          onClick={() => handleNavigate(Page.COLLECTIONS)}
          className="flex items-center space-x-4 text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]/60 hover:text-[#D4AF37] transition-all mb-20 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
          <span>L'Exposition</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-32 items-start">
          <div className="w-full lg:w-[55%] space-y-10">
            <div className="gold-border aspect-[3/4] overflow-hidden group relative">
                <img 
                    src={selectedProduct.images[activeImageIdx]} 
                    alt={selectedProduct.name} 
                    className="w-full h-full object-cover transition-all duration-1000 animate-fadeIn scale-100 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0D]/60 via-transparent to-transparent"></div>
                {selectedProduct.status && (
                    <div className="absolute top-10 right-10 glass-effect px-8 py-3 border border-[#D4AF37] text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-bold shadow-2xl">
                        {selectedProduct.status}
                    </div>
                )}
            </div>
            <div className="grid grid-cols-4 gap-4">
                {selectedProduct.images.map((img, idx) => (
                    <div 
                        key={idx} 
                        onClick={() => setActiveImageIdx(idx)}
                        className={`cursor-pointer gold-border aspect-square overflow-hidden transition-all duration-700 ${activeImageIdx === idx ? 'opacity-100 ring-2 ring-[#D4AF37] scale-105' : 'opacity-30 grayscale hover:grayscale-0 hover:opacity-100'}`}
                    >
                        <img src={img} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
          </div>

          <div className="w-full lg:w-[45%] space-y-16 lg:sticky lg:top-32">
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-[#D4AF37]/20 pb-4">
                <span className="text-[10px] uppercase tracking-[0.6em] text-[#D4AF37] font-bold">
                    Collection {selectedProduct.collection}
                </span>
                <span className="flex items-center text-[9px] text-[#25D366] uppercase tracking-widest font-bold">
                    <CheckCircle2 size={12} className="mr-2" /> Certifié Authentique
                </span>
              </div>
              <h1 className="font-display text-6xl md:text-8xl leading-none gold-gradient">{selectedProduct.name}</h1>
              <p className="text-5xl font-light tracking-widest text-[#FDF5E6] font-serif italic">{formatPrice(selectedProduct.price)}</p>
            </div>

            {poeticHook && (
                <div className="py-12 border-y border-[#D4AF37]/10 relative">
                    <div className="absolute top-0 left-0 text-[#D4AF37]/10 text-9xl font-serif">“</div>
                    <p className="italic text-3xl font-light text-[#FDF5E6]/90 leading-relaxed font-serif text-center px-10">
                        {poeticHook}
                    </p>
                </div>
            )}

            <div className="space-y-12">
                <p className="text-xl font-light leading-relaxed text-[#FDF5E6]/60 italic font-serif">
                    {selectedProduct.description}
                </p>
                
                <div className="flex flex-col space-y-8">
                    <div className="p-8 glass-effect border border-[#D4AF37]/30 space-y-6 shadow-2xl relative group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                            <Diamond size={40} className="text-[#D4AF37]" strokeWidth={0.5} />
                        </div>
                        <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-[#D4AF37]">Service Conciergerie</h4>
                        <p className="text-xs font-light text-white/40 leading-relaxed">Une acquisition d'une telle envergure mérite une attention particulière. Un expert dédié vous recontactera immédiatement.</p>
                        <button 
                            onClick={() => contactWhatsApp(selectedProduct)}
                            className="w-full py-7 bg-[#25D366] text-white text-[11px] uppercase tracking-[0.5em] font-bold hover:brightness-110 hover:scale-[1.02] transition-all flex items-center justify-center space-x-4 shadow-2xl"
                        >
                            <MessageCircle size={22} fill="white" />
                            <span>Réserver la pièce sur WhatsApp</span>
                        </button>
                    </div>
                    
                    <div className="flex gap-6">
                        <button 
                          onClick={() => toggleFavorite(selectedProduct.id)}
                          className="flex-1 py-6 gold-border flex items-center justify-center space-x-3 text-[10px] uppercase tracking-[0.3em] hover:bg-white/5 transition-all group"
                        >
                            <Heart size={18} className={`${favorites.includes(selectedProduct.id) ? "fill-[#D4AF37] text-[#D4AF37]" : "text-[#D4AF37]"} group-hover:scale-125 transition-transform`} /> 
                            <span>{favorites.includes(selectedProduct.id) ? 'Favori' : 'Coup de Cœur'}</span>
                        </button>
                        <button 
                          onClick={(e) => handleShare(selectedProduct, e)}
                          className="flex-1 py-6 gold-border flex items-center justify-center space-x-3 text-[10px] uppercase tracking-[0.3em] hover:bg-white/5 transition-all group"
                        >
                            <Share2 size={18} className="text-[#D4AF37] group-hover:scale-125 transition-transform" /> <span>Partager</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="space-y-24 pt-24">
                <div className="space-y-10">
                    <div className="flex items-center space-x-6">
                        <Sparkles size={32} className="text-[#D4AF37]" strokeWidth={1} />
                        <h3 className="text-[12px] uppercase tracking-[0.6em] font-bold gold-gradient">L'Âme de la Création</h3>
                    </div>
                    <div className="glass-effect p-12 gold-border italic font-light text-[#FDF5E6]/90 leading-loose text-2xl font-serif relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                        {isLoadingAi ? (
                          <div className="flex items-center space-x-4 animate-pulse">
                            <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                            <span className="text-sm">Inspiration en cours...</span>
                          </div>
                        ) : (aiStory || selectedProduct.story)}
                    </div>
                </div>
                
                <SizeGuide />
                
                <div className="p-12 glass-effect gold-border flex items-start space-x-10 shadow-2xl">
                    <ShieldCheck className="text-[#D4AF37] shrink-0" size={40} strokeWidth={1} />
                    <div className="space-y-4">
                        <h4 className="text-[12px] uppercase tracking-[0.4em] font-bold gold-gradient">Sérénité Totale</h4>
                        <p className="text-xs font-light text-white/50 leading-relaxed italic">
                            Chaque pièce est gravée de son numéro de série unique et bénéficie d'une traçabilité absolue du diamant au sertissage final.
                        </p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCollections = () => (
    <div className="pt-48 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-40 text-center relative">
        <h1 className="font-display text-[12rem] md:text-[20rem] mb-8 opacity-[0.02] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none uppercase tracking-widest italic">Lumière</h1>
        <h2 className="font-display text-8xl md:text-[10rem] mb-12 gold-gradient relative z-10 uppercase tracking-tighter">
          {searchQuery ? 'Révélation' : 'L\'Exposition'}
        </h2>
        {searchQuery && (
          <div className="flex items-center justify-center space-x-6 mb-12 relative z-10">
            <span className="text-[11px] uppercase tracking-[0.5em] text-white/30 border border-white/10 px-6 py-2 rounded-full">Vision : "{searchQuery}"</span>
            <button onClick={() => setSearchQuery('')} className="p-3 glass-effect rounded-full text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0F0D] transition-all">
              <X size={20} />
            </button>
          </div>
        )}
        <div className="w-64 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent mx-auto"></div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
          {filteredProducts.map(product => (
            <div key={product.id} className="relative group">
               {product.status && (
                  <div className="absolute top-4 left-4 z-20 glass-effect px-5 py-2 border border-[#D4AF37]/40 text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">
                      {product.status}
                  </div>
               )}
               <div className="absolute top-4 right-4 z-20 flex flex-col space-y-4 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <button 
                    onClick={(e) => toggleFavorite(product.id, e)}
                    className="p-3 glass-effect rounded-full border border-white/10 hover:border-[#D4AF37] transition-all"
                  >
                    <Heart size={16} className={favorites.includes(product.id) ? "fill-[#D4AF37] text-[#D4AF37]" : "text-white"} />
                  </button>
                </div>
               <ProductCard 
                  product={product} 
                  onClick={viewProduct} 
                />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-60 space-y-12 animate-sublime">
          <Search size={80} className="text-[#D4AF37]/10 mx-auto" strokeWidth={0.5} />
          <p className="text-3xl font-serif italic text-white/20">Le trésor convoité n'a pas encore été révélé.</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="px-16 py-6 gold-border text-[#D4AF37] text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-[#D4AF37] hover:text-[#0A0F0D] transition-all duration-700"
          >
            Réinitialiser l'exploration
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen text-[#FDF5E6] selection:bg-[#D4AF37] selection:text-[#0A0F0D]">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        onSearch={setSearchQuery}
        favoritesCount={favorites.length}
      />
      
      <main>
        {currentPage === Page.HOME && renderHome()}
        {currentPage === Page.COLLECTIONS && renderCollections()}
        {currentPage === Page.PRODUCT_DETAIL && renderProductDetail()}
        {currentPage === Page.ABOUT && (
          <div className="pt-60 pb-24 px-6 max-w-7xl mx-auto animate-sublime">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
                <div className="space-y-20">
                    <h2 className="font-display text-8xl md:text-9xl leading-none">La Maison <br/><span className="gold-gradient italic font-light">Éternelle</span></h2>
                    <p className="text-3xl font-serif font-light leading-relaxed text-[#FDF5E6]/80 italic">
                        "L'excellence n'est pas une destination, c'est notre souffle. Nous ne créons pas des bijoux, nous capturons des instants d'éternité pour les générations à venir."
                    </p>
                    <div className="grid grid-cols-1 gap-10">
                        <div className="flex items-center space-x-8 group">
                            <div className="w-12 h-px bg-[#D4AF37] group-hover:w-20 transition-all duration-700"></div>
                            <p className="text-[11px] uppercase tracking-[0.6em] font-bold">Maîtrise Artisanale Française</p>
                        </div>
                        <div className="flex items-center space-x-8 group">
                            <div className="w-12 h-px bg-[#D4AF37] group-hover:w-20 transition-all duration-700"></div>
                            <p className="text-[11px] uppercase tracking-[0.6em] font-bold">Pierres Sourcées Éthiquement</p>
                        </div>
                        <div className="flex items-center space-x-8 group">
                            <div className="w-12 h-px bg-[#D4AF37] group-hover:w-20 transition-all duration-700"></div>
                            <p className="text-[11px] uppercase tracking-[0.6em] font-bold">Héritage Artisanal d'Abidjan</p>
                        </div>
                    </div>
                </div>
                <div className="relative group">
                    <div className="absolute -inset-16 border border-[#D4AF37]/5 rounded-full animate-spin-slow"></div>
                    <div className="absolute -inset-8 border border-[#D4AF37]/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
                    <div className="relative z-10 overflow-hidden gold-border shadow-[0_0_100px_rgba(212,175,55,0.1)]">
                      <img src="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&q=80&w=1200" className="w-full brightness-75 group-hover:brightness-100 group-hover:scale-105 transition-all duration-[3s]" />
                    </div>
                </div>
             </div>
          </div>
        )}
      </main>

      <footer className="bg-[#0A0F0D] border-t border-[#D4AF37]/10 pt-40 pb-16 px-6 mt-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-32 mb-40 text-center md:text-left">
            <div className="space-y-12">
                <h2 className="text-5xl font-display tracking-[0.4em] uppercase gold-gradient">É&P</h2>
                <p className="text-[11px] font-sans font-light text-[#FDF5E6]/30 leading-relaxed uppercase tracking-[0.6em]">
                    L'excellence de la haute joaillerie. Un héritage de lumière éternelle qui transcende les époques.
                </p>
            </div>
            <div className="space-y-12">
                <h4 className="text-[12px] uppercase tracking-[0.6em] font-bold text-[#D4AF37]">La Conciergerie</h4>
                <ul className="text-xs font-serif italic space-y-8 text-[#FDF5E6]/40">
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-all duration-500 hover:translate-x-2">Prendre rendez-vous privé</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-all duration-500 hover:translate-x-2">Services d'Entretien</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-all duration-500 hover:translate-x-2">Livraison Diplomatique</li>
                </ul>
            </div>
            <div className="space-y-12">
                <h4 className="text-[12px] uppercase tracking-[0.6em] font-bold text-[#D4AF37]">Maison</h4>
                <ul className="text-xs font-serif italic space-y-8 text-[#FDF5E6]/40">
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-all duration-500 hover:translate-x-2" onClick={() => handleNavigate(Page.ABOUT)}>Notre Manifeste</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-all duration-500 hover:translate-x-2">Instagram Prestige</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-all duration-500 hover:translate-x-2">Archives de Création</li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-16 text-center">
            <p className="text-[10px] text-white/10 tracking-[1.5em] uppercase font-sans">© 2025 Éclat & Pureté Joaillerie — Paris • Abidjan</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
