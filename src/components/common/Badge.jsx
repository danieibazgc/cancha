import React from 'react';

/**
 * Reusable Badge component for skills and achievement tiers.
 */
export const Badge = ({
  children,
  variant = 'grey', // 'grey' | 'active' | 'bronce' | 'plata' | 'oro' | 'platino'
  className = '',
  icon,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 font-semibold text-xs rounded-full px-3 py-1 transition-all';
  
  const variants = {
    grey: 'bg-surface-container text-on-surface-variant',
    active: 'bg-primary text-white',
    // Stamped Metallic gradients
    bronce: 'bg-gradient-to-r from-amber-800 to-amber-600 text-white border border-amber-900/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]',
    plata: 'bg-gradient-to-r from-slate-500 to-slate-400 text-white border border-slate-600/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]',
    oro: 'bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-600 text-white font-bold border border-amber-600/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_2px_8px_rgba(245,166,35,0.2)] animate-pulse',
    platino: 'bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-white font-bold border border-purple-500/30 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_2px_8px_rgba(168,85,247,0.2)]'
  };

  return (
    <span
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && (
        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
