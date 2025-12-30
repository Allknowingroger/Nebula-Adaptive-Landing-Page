
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-white/5 py-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-indigo-500"></div>
          <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Nebula</span>
        </div>
        
        <div className="text-slate-500 text-sm font-medium">
          &copy; {new Date().getFullYear()} Nebula Inc. Localized adaptive workspace.
        </div>

        <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
          <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
