import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  onClick?: () => void; 
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        bg-white rounded-2xl border border-slate-100 shadow-sm 
        ${onClick ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5 active:translate-y-0' : ''}
        transition-all duration-200 ease-in-out
        p-6 ${className}
      `}
    >
      {title && (
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};