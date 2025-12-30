
import React from 'react';
import { GeneratedContent } from '../types';
import { ArrowRight, Star, ShieldCheck } from 'lucide-react';

interface HeroProps {
  content: GeneratedContent;
}

const colorMaps: Record<string, string> = {
  blue: 'from-blue-500 to-cyan-400',
  purple: 'from-purple-500 to-pink-400',
  emerald: 'from-emerald-500 to-teal-400',
  rose: 'from-rose-500 to-orange-400',
  amber: 'from-amber-500 to-yellow-400'
};

const buttonMaps: Record<string, string> = {
  blue: 'bg-blue-600 hover:bg-blue-500 shadow-blue-500/25',
  purple: 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/25',
  emerald: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/25',
  rose: 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/25',
  amber: 'bg-amber-600 hover:bg-amber-500 shadow-amber-500/25',
};

const Hero: React.FC<HeroProps> = ({ content }) => {
  const gradient = colorMaps[content.colorTheme] || colorMaps.blue;
  const btnColor = buttonMaps[content.colorTheme] || buttonMaps.blue;

  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r ${gradient} rounded-full blur-[120px] opacity-10 dark:opacity-20 animate-pulse`}></div>
        <div className={`absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-r ${gradient} rounded-full blur-[100px] opacity-5 dark:opacity-10`}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/50 dark:bg-white/5 border border-slate-300/50 dark:border-white/10 backdrop-blur-sm">
              <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${gradient}`}></span>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300 tracking-wide">{content.pricingHighlight}</span>
            </div>
            {content.complianceLabel && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/20 border border-emerald-500/20 backdrop-blur-sm">
                <ShieldCheck size={12} className="text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase">{content.complianceLabel}</span>
                </div>
            )}
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight mb-8 leading-[1.1]">
            <span className="block">{content.headline}</span>
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            {content.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className={`px-8 py-4 rounded-xl text-white font-bold text-lg transition-all transform hover:-translate-y-1 shadow-lg ${btnColor} flex items-center gap-2`}>
              {content.ctaText}
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 rounded-xl text-slate-600 dark:text-slate-300 font-semibold hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5 transition-all">
              View Documentation
            </button>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-slate-400 dark:text-slate-500 transition-opacity">
             <div className="flex items-center gap-1.5"><Star size={16} fill="currentColor" className="text-amber-400 dark:text-slate-500"/> <span className="text-sm font-medium">4.9/5 Trust Rating</span></div>
             <div className="hidden sm:block w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
             <div className="text-sm font-medium uppercase tracking-wider">{content.socialProofLabel}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
