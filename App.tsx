
import React, { useState, useEffect } from 'react';
import { UserProfile, GeneratedContent, INITIAL_PROFILE } from './types';
import { generatePageContent } from './services/geminiService';
import Hero from './components/Hero';
import Features from './components/Features';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';
import ControlPanel from './components/ControlPanel';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchContent = async (profile: UserProfile) => {
    setLoading(true);
    try {
      const generated = await generatePageContent(profile);
      setContent(generated);
    } catch (error) {
      console.error("Failed to generate content", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchContent(userProfile);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update HTML class for Tailwind dark mode
  useEffect(() => {
    if (userProfile.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [userProfile.theme]);

  const handleProfileUpdate = (newProfile: UserProfile) => {
    const themeChanged = newProfile.theme !== userProfile.theme;
    setUserProfile(newProfile);
    // Only fetch new AI content if profile data (besides theme) changed
    // We can allow theme to change instantly for UI feel, or fetch if we want AI to adjust tone
    fetchContent(newProfile);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 selection:bg-indigo-500/30 transition-colors duration-500">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 border-b border-slate-200 dark:border-white/5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-500">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-md bg-gradient-to-tr ${content ? `from-${content.colorTheme}-500 to-${content.colorTheme}-300` : 'from-indigo-500 to-purple-400'}`}></div>
            <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Nebula</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Solutions</a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Pricing</a>
          </div>
          <button className="bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-900 dark:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Log In
          </button>
        </div>
      </nav>

      <main className="min-h-screen">
        {loading || !content ? (
          // Loading Skeleton
          <div className="pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center animate-pulse">
            <div className="w-32 h-6 bg-slate-200 dark:bg-slate-800 rounded-full mb-8"></div>
            <div className="w-full max-w-3xl h-16 bg-slate-200 dark:bg-slate-800 rounded-xl mb-6"></div>
            <div className="w-full max-w-xl h-16 bg-slate-200 dark:bg-slate-800 rounded-xl mb-10"></div>
            <div className="w-full max-w-lg h-4 bg-slate-200 dark:bg-slate-800 rounded mb-4"></div>
            <div className="w-full max-w-md h-4 bg-slate-200 dark:bg-slate-800 rounded mb-12"></div>
            <div className="flex gap-4">
              <div className="w-40 h-12 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
              <div className="w-40 h-12 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
            </div>
            <div className="mt-12 text-slate-400 dark:text-slate-500 text-sm font-mono">
              Adapting to <span className="text-indigo-600 dark:text-indigo-400 font-bold uppercase">{userProfile.persona}</span>...
            </div>
          </div>
        ) : (
          // Content
          <div className="animate-in">
            <Hero content={content} />
            <Features content={content} />
            <Testimonial content={content} />
          </div>
        )}
      </main>

      <Footer />

      <ControlPanel 
        profile={userProfile} 
        onUpdate={handleProfileUpdate} 
        loading={loading} 
      />
    </div>
  );
};

export default App;
