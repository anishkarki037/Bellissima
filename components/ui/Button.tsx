import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-8 py-3 rounded-full font-medium transition-all duration-300 text-sm tracking-wide flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-black text-white hover:bg-zinc-800 border border-transparent",
    outline: "bg-transparent text-black border border-black hover:bg-black hover:text-white",
    white: "bg-white text-black hover:bg-zinc-100 border border-transparent shadow-sm"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};