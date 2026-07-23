import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowLeft, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="max-w-md mx-auto text-center py-20 px-4 animate-fade-in flex flex-col items-center justify-center min-h-[70vh]">
      <div className="p-5 bg-indigo-500/10 rounded-full border border-indigo-500/15 mb-6 text-indigo-400 animate-bounce-subtle">
        <HelpCircle className="w-16 h-16" />
      </div>
      <h1 className="text-6xl font-black text-white tracking-tight">404</h1>
      <h2 className="text-xl font-bold text-slate-200 mt-2 mb-4">Page Not Found</h2>
      <p className="text-slate-450 text-sm mb-8 leading-relaxed max-w-xs">
        The requested path does not exist, or has been relocated to another register. Let's return you back.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          to="/"
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-550 text-white font-semibold rounded-xl shadow-lg shadow-indigo-950/20 transition-all duration-200"
        >
          <Home className="w-4 h-4" />
          Go to Dashboard
        </Link>
        <Link
          to="/students"
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 rounded-xl transition-all duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          View Directory
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
