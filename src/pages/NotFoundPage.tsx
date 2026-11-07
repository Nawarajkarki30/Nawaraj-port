import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center px-4 bg-[#0D0E0C]">
      <div className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest mb-2">
        ERROR 404
      </div>
      <h1 className="text-4xl sm:text-6xl font-display font-medium text-[#F5F5EF]">
        Page Not Found
      </h1>
      <p className="mt-4 text-[#9B9E95] max-w-md">
        The requested address does not correspond to an active route.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#C7F36B] hover:bg-[#d6f888] text-[#0D0E0C] font-mono text-xs uppercase tracking-wider font-semibold transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Portfolio</span>
      </Link>
    </main>
  );
};
