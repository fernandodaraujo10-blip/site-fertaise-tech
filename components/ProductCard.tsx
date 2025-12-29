
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isExternal = product.pageUrl.startsWith('http');
  
  return (
    <div className="group relative bg-[#0a0805] rounded-[24px] overflow-hidden border border-[#C9A24D]/20 hover:border-[#D4AF37]/60 transition-all duration-500 flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_45px_rgba(212,175,55,0.15)]">
      {/* App Image Container */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#000]">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 p-4"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0805] via-transparent to-transparent opacity-60"></div>
        <span className="absolute top-4 right-4 px-3 py-1 bg-[#C9A24D] text-[#0a0805] text-[10px] uppercase font-black tracking-widest rounded-md shadow-lg">
          {product.category}
        </span>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-black text-white mb-2 tracking-tight group-hover:text-[#D4AF37] transition-colors">
          {product.name}
        </h3>
        
        <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {product.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag} 
              className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-[#C9A24D]/10 text-[#C9A24D] border border-[#C9A24D]/20"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <a 
          href={product.pageUrl} 
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="w-full bg-gradient-to-r from-[#C9A24D] to-[#D4AF37] text-[#0a0805] text-xs font-black uppercase tracking-widest py-4 rounded-xl text-center transition-all shadow-xl hover:brightness-110 active:scale-95 flex items-center justify-center gap-2"
        >
          {isExternal ? 'Abrir App' : 'Ver Detalhes'} <i className="fas fa-chevron-right text-[10px]"></i>
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
