import React from 'react';
import { Star } from 'lucide-react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }> = ({ 
  className = '', 
  variant = 'primary', 
  children, 
  ...props 
}) => {
  const baseStyle = "relative overflow-hidden font-bold tracking-wide rounded-2xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary text-white shadow-neon hover:shadow-neon-hover",
    secondary: "bg-white text-black hover:bg-slate-100",
    outline: "border-2 border-white/20 text-white hover:bg-white/10",
    ghost: "bg-transparent text-white hover:bg-white/5",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`px-2 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${className}`}>
    {children}
  </span>
);

export const Rating: React.FC<{ value: number; count?: number }> = ({ value, count }) => (
  <div className="flex items-center gap-1">
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={12} fill={i < Math.floor(value) ? "currentColor" : "none"} strokeWidth={3} className={i < Math.floor(value) ? "" : "opacity-30"} />
      ))}
    </div>
    {count && <span className="text-xs text-slate-400 font-medium">({count})</span>}
  </div>
);

export const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => (
  <div className="animate-[fadeIn_0.5s_ease-out_forwards]" style={{ animationDelay: `${delay}ms` }}>
    {children}
  </div>
);