
import React from 'react';
import { Product } from '../types';
import { formatPrice } from '../constants';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="group cursor-pointer animate-sublime"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[3/4] overflow-hidden mb-6 gold-border">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-90 group-hover:brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0D]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out">
           <button className="w-full py-4 glass-effect text-[9px] uppercase tracking-[0.3em] text-[#D4AF37] gold-border">
             Explorer la Pièce
           </button>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-[9px] font-sans uppercase tracking-[0.4em] text-[#D4AF37]/60 mb-3">{product.collection}</p>
        <h3 className="font-display text-xl mb-2 tracking-wide group-hover:gold-gradient transition-all">{product.name}</h3>
        <p className="text-xs font-sans tracking-[0.2em] text-[#FDF5E6]/60">{formatPrice(product.price)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
