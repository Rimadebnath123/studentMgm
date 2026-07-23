import React from 'react';
import { UserX, Inbox } from 'lucide-react';

const EmptyState = ({ type = 'empty', message, onClearSearch }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-900/30 border border-slate-800/40 rounded-2xl max-w-xl mx-auto my-8">
      <div className="p-4 bg-slate-800/40 rounded-full mb-4 text-slate-500">
        {type === 'search' ? (
          <UserX className="w-10 h-10 text-indigo-400" />
        ) : (
          <Inbox className="w-10 h-10 text-slate-400" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-slate-200 mb-2">
        {type === 'search' ? 'No Results Found' : 'No Students Registered'}
      </h3>
      <p className="text-slate-400 text-sm mb-6 max-w-sm leading-relaxed">
        {message || (type === 'search' 
          ? "We couldn't find any students matching your search criteria. Try resetting the search input." 
          : "There are currently no students registered. Get started by adding a new student record.")
        }
      </p>
      {type === 'search' && onClearSearch && (
        <button
          onClick={onClearSearch}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-550 shadow-lg shadow-indigo-950/20 rounded-xl transition-all duration-200 cursor-pointer"
        >
          Clear Search Filter
        </button>
      )}
    </div>
  );
};

export default EmptyState;
