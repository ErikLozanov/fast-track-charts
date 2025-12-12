import React from 'react';

interface BadgeProps {
  status: 'Critical' | 'Strong' | 'Average' | string;
}

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  const styles = {
    Critical: 'bg-red-50 text-red-700 border-red-200',
    Strong: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Average: 'bg-amber-50 text-amber-700 border-amber-200',
  };
  const activeStyle = styles[status as keyof typeof styles] || 'bg-slate-50 text-slate-700 border-slate-200';

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${activeStyle}`}>
      {status}
    </span>
  );
};