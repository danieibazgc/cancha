import React from 'react';

/**
 * Reusable and accessible Button component following Clean Code principles.
 */
export const Button = React.forwardRef(({
  children,
  type = 'button',
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost' | 'icon'
  size = 'md', // 'sm' | 'md' | 'lg'
  disabled = false,
  className = '',
  onClick,
  ariaLabel,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-container soft-shadow active:scale-[0.98]',
    secondary: 'bg-secondary text-white hover:opacity-90 active:scale-[0.98]',
    outline: 'border border-outline text-on-surface hover:bg-surface-container-low active:scale-[0.98]',
    ghost: 'text-on-surface hover:bg-surface-container-low',
    icon: 'text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-low'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${variant !== 'icon' ? sizes[size] : ''} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
