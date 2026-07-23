import React from 'react';

const Loader = ({ size = 'medium', fullPage = false }) => {
  const sizeClasses = {
    small: 'w-6 h-6 border-2',
    medium: 'w-12 h-12 border-4',
    large: 'w-16 h-16 border-4'
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`relative ${sizeClasses[size] || sizeClasses.medium} border-t-indigo-500 border-r-transparent border-b-indigo-400 border-l-transparent rounded-full animate-spin`}>
        <div className="absolute inset-0.5 rounded-full border border-slate-800"></div>
      </div>
      <p className="text-slate-400 text-sm font-medium tracking-wide animate-pulse">Loading...</p>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return <div className="flex items-center justify-center p-8">{spinner}</div>;
};

export default Loader;
