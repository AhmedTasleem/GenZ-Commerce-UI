import React from 'react';
import { ArrowRight, Flame, Sparkles, TrendingUp } from 'lucide-react';
import { AppState, Product } from '../types';
import { Button, Badge } from '../components/Shared';

const MOCK_DROPS: Product[] = [
  { id: '1', name: 'Cyber Puffer Vest', price: 89, category: 'Outerwear', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop', rating: 4.8, reviewCount: 124, isNew: true },
  { id: '2', name: 'Liquid Metal Tee', price: 45, category: 'Tops', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop', rating: 4.5, reviewCount: 89, isTrending: true },
  { id: '3', name: 'Cargo Tech Pants', price: 110, category: 'Bottoms', image: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=800&auto=format&fit=crop', rating: 4.9, reviewCount: 201 },
];

export const Home: React.FC<{ appState: AppState }> = ({ appState }) => {
  return (
    <div className="flex flex-col gap-8 pb-24">
      {/* Hero Section */}
      <div className="relative w-full h-[70vh] md:h-[600px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?q=80&w=1200&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover object-top"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 flex flex-col items-start gap-4">
          <Badge className="bg-accent-green text-black animate-pulse-slow">New Season</Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.9] tracking-tighter uppercase drop-shadow-2xl">
            Neon<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Future</span>
          </h1>
          <p className="text-slate-200 max-w-xs font-medium backdrop-blur-sm bg-black/20 p-2 rounded-lg border border-white/10">
            Digital-first streetwear for the connected generation.
          </p>
          <Button onClick={() => appState.navigate('SHOP')} className="px-8 py-4 text-lg">
            Shop The Drop <ArrowRight size={20} />
          </Button>
        </div>
      </div>

      {/* Trending Ticker */}
      <div className="w-full bg-primary/10 border-y border-primary/20 py-3 overflow-hidden whitespace-nowrap">
        <div className="inline-flex gap-8 animate-float items-center">
          {[...Array(5)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                <Flame size={14} /> Selling Fast
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                <Sparkles size={14} /> New Arrivals
              </span>
              <span className="text-slate-600">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Curated Drops */}
      <section className="px-5">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Latest Drops <TrendingUp className="text-accent-green" size={24} />
            </h2>
            <p className="text-sm text-slate-400 mt-1">Curated for you based on trends</p>
          </div>
          <button onClick={() => appState.navigate('SHOP')} className="text-primary text-sm font-bold hover:underline">View all</button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-8 hide-scrollbar snap-x">
          {MOCK_DROPS.map((product) => (
            <div 
              key={product.id} 
              className="snap-start min-w-[260px] relative group cursor-pointer"
              onClick={() => appState.navigate('PRODUCT_DETAIL', product)}
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-3 relative">
                <img 
                  src={product.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={product.name} 
                />
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowRight size={16} className="-rotate-45" />
                </div>
                {product.isNew && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-primary text-white shadow-neon-sm">New</Badge>
                  </div>
                )}
              </div>
              <h3 className="font-bold text-lg truncate">{product.name}</h3>
              <div className="flex items-center justify-between mt-1">
                <span className="text-slate-400 text-sm">{product.category}</span>
                <span className="font-bold">${product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-5 mb-8">
        <div className="bg-gradient-to-br from-surface-dark to-black border border-white/10 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
            
            <h3 className="text-2xl font-bold mb-4 relative z-10">Join the Cult</h3>
            <p className="text-slate-400 mb-6 relative z-10">Tag @NeonFashion to be featured on our global feed.</p>
            
            <div className="grid grid-cols-3 gap-2 relative z-10">
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80" className="rounded-xl w-full aspect-square object-cover" />
                <img src="https://images.unsplash.com/photo-1529139574466-a302d27f6054?w=400&q=80" className="rounded-xl w-full aspect-square object-cover" />
                <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80" className="rounded-xl w-full aspect-square object-cover" />
            </div>
        </div>
      </section>
    </div>
  );
};