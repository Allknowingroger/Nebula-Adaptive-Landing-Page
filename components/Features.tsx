
import React from 'react';
import { GeneratedContent } from '../types';
import { Zap, Shield, Users, BarChart, Globe, Cpu } from 'lucide-react';

interface FeaturesProps {
  content: GeneratedContent;
}

const iconMap = {
  Zap,
  Shield,
  Users,
  BarChart,
  Globe,
  Cpu
};

const Features: React.FC<FeaturesProps> = ({ content }) => {
  return (
    <section className="py-24 bg-white/50 dark:bg-slate-900/50 relative border-y border-slate-200 dark:border-white/5 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Built for your workflow</h2>
          <p className="text-slate-600 dark:text-slate-400">
            We adapt to how you work, not the other way around. Here is why <span className="text-indigo-600 dark:text-indigo-400 font-bold">{content.testimonial.company}</span> and others choose Nebula.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.features.map((feature, idx) => {
            const Icon = iconMap[feature.iconName] || Zap;
            return (
              <div key={idx} className="group p-8 rounded-2xl bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-white/5 hover:border-indigo-200 dark:hover:border-white/10 hover:shadow-xl dark:hover:shadow-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300">
                <div className={`w-12 h-12 rounded-lg mb-6 flex items-center justify-center bg-slate-100 dark:bg-white/5 group-hover:bg-indigo-100 dark:group-hover:bg-white/10 transition-colors`}>
                  <Icon className={`text-${content.colorTheme}-600 dark:text-${content.colorTheme}-400`} size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
