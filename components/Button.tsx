import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'special';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'w-full text-white font-bold py-4 px-4 rounded-2xl shadow-lg transform transition-all duration-150 focus:outline-none focus:ring-4 ring-offset-2 ring-offset-transparent font-fredoka text-xl';
  
  const variantClasses = {
    primary: 'bg-sky-500 border-b-4 border-sky-700 hover:bg-sky-400 active:translate-y-1 active:border-b-2 focus:ring-sky-300',
    secondary: 'bg-slate-500 border-b-4 border-slate-700 hover:bg-slate-400 active:translate-y-1 active:border-b-2 focus:ring-slate-300',
    special: 'bg-rose-500 border-b-4 border-rose-700 hover:bg-rose-400 active:translate-y-1 active:border-b-2 focus:ring-rose-300 text-2xl',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;