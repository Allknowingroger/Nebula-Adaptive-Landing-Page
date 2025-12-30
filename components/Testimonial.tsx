
import React from 'react';
import { GeneratedContent } from '../types';
import { Quote } from 'lucide-react';

interface TestimonialProps {
  content: GeneratedContent;
}

const Testimonial: React.FC<TestimonialProps> = ({ content }) => {
  const { testimonial } = content;

  const seed = testimonial.author.length;
  const avatarUrl = `https://picsum.photos/seed/${seed}/100/100`;

  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto relative">
          <Quote className={`absolute -top-10 -left-10 text-indigo-500/5 dark:text-${content.colorTheme}-500/10 transform -scale-x-100`} size={120} />
          
          <div className="relative z-10 text-center">
            <h3 className="text-2xl md:text-4xl font-medium text-slate-800 dark:text-white leading-relaxed mb-10">
              "{testimonial.quote}"
            </h3>
            
            <div className="flex items-center justify-center gap-4">
              <img 
                src={avatarUrl} 
                alt={testimonial.author}
                className="w-12 h-12 rounded-full border-2 border-slate-200 dark:border-white/10 shadow-lg"
              />
              <div className="text-left">
                <div className="text-slate-900 dark:text-white font-bold">{testimonial.author}</div>
                <div className={`text-sm font-medium text-indigo-600 dark:text-${content.colorTheme}-400`}>
                  {testimonial.role} at {testimonial.company}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
