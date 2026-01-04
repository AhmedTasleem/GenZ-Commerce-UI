import React, { useState, useEffect } from 'react';
import { Home as HomeIcon, ShoppingBag, User, Search, ShoppingCart, Menu } from 'lucide-react';
import { AppState, CartItem, Product, ViewState } from './types';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';

export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = (newView: ViewState, product?: Product) => {
    window.scrollTo(0, 0);
    if (product) setSelectedProduct(product);
    setView(newView);
  };

  const addToCart = (product: Product, selectedSize: string, selectedColor: string) => {
    const newItem: CartItem = { ...product, quantity: 1, selectedSize, selectedColor };
    setCart([...cart, newItem]);
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const appState: AppState = {
    view,
    selectedProduct,
    cart,
    addToCart,
    removeFromCart,
    navigate
  };

  const renderView = () => {
    switch (view) {
      case 'HOME': return <Home appState={appState} />;
      case 'SHOP': return <Shop appState={appState} />;
      case 'PRODUCT_DETAIL': 
        return selectedProduct ? <ProductDetail product={selectedProduct} appState={appState} /> : <Shop appState={appState} />;
      case 'CART':
        // Simplified Cart View Redirecting to Checkout immediately for this demo
        // In a real app, this would be a cart review page
        return <Checkout appState={appState} />;
      case 'CHECKOUT': return <Checkout appState={appState} />;
      default: return <Home appState={appState} />;
    }
  };

  return (
    <div className="bg-background-dark min-h-screen text-white max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-white/5">
      
      {/* Top Navigation (Only on Home/Shop) */}
      {(view === 'HOME' || view === 'SHOP') && (
        <nav className="sticky top-0 z-40 bg-background-dark/80 backdrop-blur-xl border-b border-white/5 px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <Menu size={24} />
             </button>
             <span className="font-extrabold text-xl tracking-tight text-white cursor-pointer" onClick={() => navigate('HOME')}>NEON</span>
          </div>
          <div className="flex items-center gap-4">
            <Search size={22} className="text-slate-300" />
            <div className="relative cursor-pointer" onClick={() => navigate('CART')}>
              <ShoppingBag size={22} className="text-slate-300" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-neon">
                  {cart.length}
                </span>
              )}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content Area */}
      <main className="min-h-screen">
        {renderView()}
      </main>

      {/* Bottom Navigation (Only on Home/Shop) */}
      {(view === 'HOME' || view === 'SHOP') && (
        <div className="fixed bottom-0 w-full max-w-md bg-background-dark/90 backdrop-blur-xl border-t border-white/10 z-50 px-6 py-4 flex justify-between items-center pb-8">
          <button 
            onClick={() => navigate('HOME')} 
            className={`flex flex-col items-center gap-1 ${view === 'HOME' ? 'text-primary drop-shadow-[0_0_8px_rgba(238,43,238,0.5)]' : 'text-slate-500'}`}
          >
            <HomeIcon size={24} strokeWidth={view === 'HOME' ? 3 : 2} />
          </button>
          
          <button 
            onClick={() => navigate('SHOP')} 
            className={`flex flex-col items-center gap-1 ${view === 'SHOP' ? 'text-primary drop-shadow-[0_0_8px_rgba(238,43,238,0.5)]' : 'text-slate-500'}`}
          >
            <ShoppingCart size={24} strokeWidth={view === 'SHOP' ? 3 : 2} />
          </button>

          <button className="flex flex-col items-center gap-1 text-slate-500">
            <User size={24} />
          </button>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
            <div className="h-full w-2/3 bg-background-dark border-r border-white/10 p-6 flex flex-col gap-6 animate-[slideRight_0.3s_ease-out]">
                <div className="flex justify-between items-center mb-6">
                    <span className="font-extrabold text-2xl tracking-tight text-primary">NEON</span>
                    <button onClick={() => setIsMenuOpen(false)} className="text-slate-400">Close</button>
                </div>
                {['New Arrivals', 'Clothing', 'Accessories', 'Collections', 'Sale'].map((item) => (
                    <button key={item} className="text-left text-2xl font-bold text-white hover:text-primary transition-colors">
                        {item}
                    </button>
                ))}
                 <div className="mt-auto pt-6 border-t border-white/10 text-sm text-slate-500">
                    <p>© 2024 NEON Fashion.</p>
                </div>
            </div>
            <div className="absolute inset-0 -z-10" onClick={() => setIsMenuOpen(false)} />
        </div>
      )}
    </div>
  );
}