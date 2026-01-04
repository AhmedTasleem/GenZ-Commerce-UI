import React, { useState } from 'react';
import { Filter, Search, Heart, ShoppingBag } from 'lucide-react';
import { AppState, Product } from '../types';
import { Badge, Rating } from '../components/Shared';

const PRODUCTS: Product[] = [
  { id: '1', name: 'Cyber Puffer Vest', price: 89, category: 'Outerwear', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800', rating: 4.8, reviewCount: 124, isNew: true },
  { id: '2', name: 'Liquid Metal Tee', price: 45, category: 'Tops', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800', rating: 4.5, reviewCount: 89, isTrending: true },
  { id: '3', name: 'Cargo Tech Pants', price: 110, category: 'Bottoms', image: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=800', rating: 4.9, reviewCount: 201 },
  { id: '4', name: 'Neon Soul Hoodie', price: 75, category: 'Tops', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800', rating: 4.7, reviewCount: 56 },
  { id: '5', name: 'Matrix Shades', price: 35, category: 'Accessories', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800', rating: 4.6, reviewCount: 312 },
  { id: '6', name: 'Platform Cyber Boots', price: 145, category: 'Footwear', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800', rating: 4.9, reviewCount: 88, isNew: true },
];

const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];

export const Shop: React.FC<{ appState: AppState }> = ({ appState }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-20 pb-24 px-5 min-h-screen">
      {/* Header & Search */}
      <div className="flex flex-col gap-4 mb-8">
        <h1 className="text-3xl font-extrabold">Collection</h1>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search items..." 
            className="w-full bg-surface-dark border-none rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary"
          />
          <Search className="absolute left-3 top-3.5 text-slate-500" size={18} />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-6 hide-scrollbar -mx-5 px-5">
        <button 
          className="bg-surface-dark p-3 rounded-xl border border-white/10 shrink-0"
        >
          <Filter size={18} />
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
              activeCategory === cat 
                ? 'bg-white text-black shadow-neon-sm scale-105' 
                : 'bg-surface-dark text-slate-400 border border-white/5 hover:bg-surface-lighter'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <div 
            key={product.id} 
            className="group relative flex flex-col gap-2"
          >
            <div 
              className="relative aspect-[3/4] bg-surface-dark rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => appState.navigate('PRODUCT_DETAIL', product)}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              
              {/* Overlay Actions */}
              <div className="absolute inset-x-0 bottom-0 p-3 flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
                <button 
                    onClick={(e) => { e.stopPropagation(); appState.addToCart(product, 'M', 'Black'); }}
                    className="flex-1 bg-white text-black py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 hover:bg-slate-200"
                >
                    <ShoppingBag size={14} /> Add
                </button>
              </div>

              <button className="absolute top-2 right-2 p-2 bg-black/30 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-white transition-colors">
                <Heart size={16} />
              </button>
            </div>

            <div onClick={() => appState.navigate('PRODUCT_DETAIL', product)} className="cursor-pointer">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-sm leading-tight text-white/90">{product.name}</h3>
                <span className="font-bold text-sm">${product.price}</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{product.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};