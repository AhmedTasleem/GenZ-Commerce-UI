import React from 'react';
import { ArrowLeft, ArrowRight, CreditCard, Lock, ShieldCheck, Calendar, HelpCircle, CheckCircle, Wallet } from 'lucide-react';
import { AppState } from '../types';

export const Checkout: React.FC<{ appState: AppState }> = ({ appState }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col pb-32 max-w-md mx-auto bg-background-dark animate-fade-in">
      
      {/* Header */}
      <div className="sticky top-0 z-30 flex items-center bg-background-dark/90 backdrop-blur-md p-4 pt-6 pb-2 justify-between border-b border-white/5">
        <button 
          onClick={() => appState.navigate('CART')}
          className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Checkout</h2>
      </div>

      {/* Progress Stepper */}
      <div className="flex w-full flex-col gap-2 px-6 py-4">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <span>Cart</span>
          <span>Shipping</span>
          <span className="text-primary">Payment</span>
        </div>
        <div className="flex w-full flex-row items-center gap-1.5">
          <div className="h-1 flex-1 rounded-full bg-primary/40"></div>
          <div className="h-1 flex-1 rounded-full bg-primary/40"></div>
          <div className="h-1 flex-1 rounded-full bg-primary shadow-[0_0_8px_rgba(238,43,238,0.6)]"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-5 flex flex-col gap-6">
        
        {/* Title */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Payment</h1>
          <p className="text-slate-400 text-sm mt-1 font-medium">Choose how you want to pay</p>
        </div>

        {/* Credit Card Visualization */}
        <div className="relative w-full aspect-[1.586/1] perspective-1000 group cursor-pointer">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3b2d3b] to-[#1a0f1a] overflow-hidden shadow-xl shadow-primary/10 border border-white/10 transform transition-transform duration-500 group-hover:scale-[1.02]">
            {/* Pattern */}
            <div className="absolute inset-0 opacity-60 mix-blend-overlay bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/texture/600/400')" }}></div>
            {/* Gloss */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-50"></div>
            
            {/* Content */}
            <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 text-white">
              <div className="flex justify-between items-start">
                <span className="material-symbols-outlined text-3xl opacity-90 drop-shadow-md"><CreditCard className="w-8 h-8 opacity-80" /></span>
                <span className="font-bold text-lg italic opacity-90 tracking-wider">VISA</span>
              </div>
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-mono tracking-widest drop-shadow-md">••••</span>
                  <span className="text-2xl font-mono tracking-widest drop-shadow-md">••••</span>
                  <span className="text-2xl font-mono tracking-widest drop-shadow-md">••••</span>
                  <span className="text-2xl font-mono tracking-widest drop-shadow-md">4242</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase opacity-70 tracking-widest font-bold">Card Holder</span>
                    <span className="text-sm font-semibold tracking-wider text-shadow-sm">ALEXA SMITH</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] uppercase opacity-70 tracking-widest font-bold">Expires</span>
                    <span className="text-sm font-semibold tracking-wider text-shadow-sm">09/25</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="flex gap-3 overflow-x-auto pb-4 pt-2 hide-scrollbar -mx-5 px-5 snap-x">
          <label className="snap-start relative group cursor-pointer shrink-0">
            <input defaultChecked className="peer sr-only" name="method" type="radio" />
            <div className="flex h-11 items-center gap-2 rounded-xl bg-surface-dark border border-white/10 px-5 transition-all peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary peer-checked:shadow-neon">
              <CreditCard size={20} />
              <span className="text-sm font-bold">Card</span>
            </div>
          </label>
          <label className="snap-start relative group cursor-pointer shrink-0">
            <input className="peer sr-only" name="method" type="radio" />
            <div className="flex h-11 items-center gap-2 rounded-xl bg-surface-dark border border-white/10 px-5 text-slate-300 transition-all peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary peer-checked:shadow-neon hover:bg-surface-lighter">
              <Wallet size={20} />
              <span className="text-sm font-medium">Apple Pay</span>
            </div>
          </label>
           <label className="snap-start relative group cursor-pointer shrink-0">
            <input className="peer sr-only" name="method" type="radio" />
            <div className="flex h-11 items-center gap-2 rounded-xl bg-surface-dark border border-white/10 px-5 text-slate-300 transition-all peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary peer-checked:shadow-neon hover:bg-surface-lighter">
              <span className="text-sm font-medium">PayPal</span>
            </div>
          </label>
        </div>

        {/* Saved Cards Toggle */}
        <div className="flex p-1.5 bg-surface-dark rounded-xl">
          <button className="flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors">Saved Cards</button>
          <button className="flex-1 py-2.5 rounded-lg bg-surface-lighter shadow-sm text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/10">New Card</button>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-4">
          <div className="group">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">Cardholder Name</label>
            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CreditCard className="text-slate-400" size={18} />
              </div>
              <input className="block w-full rounded-xl border-0 py-3.5 pl-10 pr-4 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary focus:bg-surface-lighter transition-all text-sm font-semibold" type="text" defaultValue="Alexa Smith" />
            </div>
          </div>

          <div className="group">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">Card Number</label>
            <div className="relative flex items-center">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CreditCard className="text-slate-400" size={18} />
              </div>
              <input className="block w-full rounded-xl border-0 py-3.5 pl-10 pr-10 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary focus:bg-surface-lighter transition-all text-sm font-mono tracking-wide" placeholder="0000 0000 0000 0000" type="text" />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <CheckCircle className="text-primary" size={18} />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="group flex-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">Expiry Date</label>
              <div className="relative flex items-center">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="text-slate-400" size={18} />
                </div>
                <input className="block w-full rounded-xl border-0 py-3.5 pl-10 pr-4 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary focus:bg-surface-lighter transition-all text-sm font-mono" placeholder="MM/YY" type="text" />
              </div>
            </div>
            <div className="group flex-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">CVV</label>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="text-slate-400" size={18} />
                </div>
                <input className="block w-full rounded-xl border-0 py-3.5 pl-10 pr-10 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary focus:bg-surface-lighter transition-all text-sm font-mono" placeholder="123" type="password" />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-help">
                  <HelpCircle className="text-slate-400" size={16} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between py-2 pl-1">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-bold text-white">Save card details</span>
              <span className="text-xs text-slate-400">Securely save for future purchases</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input defaultChecked className="sr-only peer" type="checkbox" />
              <div className="w-11 h-6 bg-surface-dark peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-sm peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        {/* Order Summary */}
        <div className="mt-2 rounded-xl bg-surface-dark p-4 shadow-sm ring-1 ring-white/5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-slate-400 text-sm font-medium">Subtotal</span>
            <span className="text-white font-bold">$165.00</span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-slate-400 text-sm font-medium">Shipping</span>
            <span className="text-white font-bold">$12.00</span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-primary text-sm font-bold">Promo (SUMMER24)</span>
            <span className="text-primary font-bold">-$32.00</span>
          </div>
          <div className="h-px w-full bg-white/10 my-3"></div>
          <div className="flex justify-between items-center">
            <span className="text-white font-extrabold text-lg">Total</span>
            <span className="text-white font-extrabold text-2xl tracking-tight">$145.00</span>
          </div>
        </div>

        {/* Security Footer */}
        <div className="flex justify-center items-center gap-6 py-4 opacity-40 mb-20">
          <div className="flex items-center gap-1">
            <Lock size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">SSL Secure</span>
          </div>
          <div className="h-1 w-1 bg-current rounded-full"></div>
          <div className="flex items-center gap-1">
            <ShieldCheck size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">Trusted</span>
          </div>
        </div>

        {/* Pay Button */}
        <div className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent pt-12 pb-8 z-30 max-w-md mx-auto">
            <button className="w-full relative group overflow-hidden rounded-2xl bg-primary p-4 shadow-neon hover:shadow-neon-hover transition-all active:scale-[0.98]">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
            <span className="relative flex items-center justify-between px-2">
                <span className="text-white font-extrabold text-lg tracking-wide uppercase">Pay $145.00</span>
                <div className="flex items-center justify-center bg-white/20 rounded-full w-8 h-8 group-hover:bg-white/30 transition-colors">
                 <ArrowRight className="text-white" size={20} />
                </div>
            </span>
            </button>
        </div>

      </div>
    </div>
  );
};