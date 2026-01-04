import React, { useState } from 'react';
import { ArrowLeft, Heart, Share2, Star, Truck, ShieldCheck, ChevronDown } from 'lucide-react';
import { AppState, Product } from '../types';
import { Button, Badge, Rating } from '../components/Shared';

export const ProductDetail: React.FC<{ product: Product; appState: AppState }> = ({ product, appState }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Black');

  const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
  const COLORS = [
    { name: 'Black', class: 'bg-black' },
    { name: 'Neon', class: 'bg-primary' },
    { name: 'Silver', class: 'bg-slate-300' }
  ];

  return (
    <div className="pb-28 bg-background-dark min-h-screen">
      {/* Nav Overlay */}
      <div className="fixed top-0 inset-x-0 z-20 flex justify-between items-center p-4 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
        <button 
          onClick={() => appState.navigate('SHOP')}
          className="pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md border border-white/10 active:scale-95 transition-transform"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md border border-white/10 active:scale-95 transition-transform">
            <Share2 size={18} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md border border-white/10 active:scale-95 transition-transform">
            <Heart size={18} />
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative h-[65vh] w-full bg-surface-dark">
        <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {[0, 1, 2].map(i => (
                <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === 0 ? 'w-6 bg-primary shadow-neon' : 'bg-white/30'}`} />
            ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative -mt-6 rounded-t-3xl bg-background-dark px-6 pt-8 border-t border-white/5 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-primary/20 text-primary border border-primary/20">Best Seller</Badge>
                    <Rating value={product.rating} count={product.reviewCount} />
                </div>
                <h1 className="text-3xl font-extrabold">{product.name}</h1>
            </div>
            <div className="text-2xl font-bold">${product.price}</div>
        </div>

        {/* Color Selection */}
        <div className="mb-6">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 block">Select Color</label>
            <div className="flex gap-4">
                {COLORS.map(color => (
                    <button 
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${selectedColor === color.name ? 'border-primary p-1' : 'border-transparent'}`}
                    >
                        <div className={`w-full h-full rounded-full ${color.class} ${color.name === 'White' ? 'bg-white' : ''} shadow-sm`} />
                    </button>
                ))}
            </div>
        </div>

        {/* Size Selection */}
        <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Select Size</label>
                <button className="text-xs font-bold text-primary underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-5 gap-3">
                {SIZES.map(size => (
                    <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-12 rounded-xl font-bold text-sm transition-all border ${
                            selectedSize === size 
                            ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                            : 'bg-surface-dark border-white/5 text-slate-400 hover:bg-surface-lighter'
                        }`}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>

        {/* Accordions */}
        <div className="space-y-4 mb-8">
            {['Description', 'Shipping & Returns', 'Reviews'].map((item) => (
                <div key={item} className="border-b border-white/5 pb-4">
                    <button className="flex justify-between items-center w-full py-2">
                        <span className="font-bold text-slate-300">{item}</span>
                        <ChevronDown size={16} className="text-slate-500" />
                    </button>
                </div>
            ))}
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-surface-dark/50 border border-white/5 mb-4">
            <div className="flex items-center gap-3">
                <Truck className="text-primary" size={20} />
                <div>
                    <p className="text-xs font-bold">Free Shipping</p>
                    <p className="text-[10px] text-slate-500">On orders over $150</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <ShieldCheck className="text-primary" size={20} />
                <div>
                    <p className="text-xs font-bold">Secure Checkout</p>
                    <p className="text-[10px] text-slate-500">Encrypted payment</p>
                </div>
            </div>
        </div>

      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-dark/90 backdrop-blur-xl border-t border-white/10 z-30 pb-8">
        <Button 
            onClick={() => {
                appState.addToCart(product, selectedSize, selectedColor);
                appState.navigate('CART');
            }}
            className="w-full py-4 text-lg uppercase tracking-wider"
        >
            Add to Cart - ${product.price}
        </Button>
      </div>
    </div>
  );
};