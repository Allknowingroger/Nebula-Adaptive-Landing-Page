
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Settings, RefreshCw, X, ChevronRight, Sun, Moon } from 'lucide-react';

interface ControlPanelProps {
  profile: UserProfile;
  onUpdate: (newProfile: UserProfile) => void;
  loading: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ profile, onUpdate, loading }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [tempProfile, setTempProfile] = useState<UserProfile>(profile);

  const presets = [
    {
      name: "The US Developer",
      data: {
        referrer: "github.com",
        searchQuery: "fastest markdown editor for engineering teams",
        deviceType: "Desktop" as const,
        location: "Seattle, WA",
        country: "United States",
        persona: "Senior Engineer",
        theme: "dark" as const
      }
    },
    {
      name: "The UK Marketer",
      data: {
        referrer: "linkedin.com",
        searchQuery: "all in one content planning workspace",
        deviceType: "Tablet" as const,
        location: "London",
        country: "United Kingdom",
        persona: "Marketing Director",
        theme: "light" as const
      }
    },
    {
      name: "The German Enterprise",
      data: {
        referrer: "handelsblatt.com",
        searchQuery: "sichere projektmanagement software",
        deviceType: "Desktop" as const,
        location: "Berlin",
        country: "Germany",
        persona: "CTO",
        theme: "dark" as const
      }
    },
    {
      name: "The Japanese Student",
      data: {
        referrer: "google.co.jp",
        searchQuery: "best study app for university",
        deviceType: "Mobile" as const,
        location: "Tokyo",
        country: "Japan",
        persona: "Student",
        theme: "light" as const
      }
    }
  ];

  const handleApply = () => {
    onUpdate(tempProfile);
  };

  const loadPreset = (preset: typeof presets[0]) => {
    setTempProfile(preset.data);
    onUpdate(preset.data);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-indigo-600 text-white p-4 rounded-full shadow-2xl hover:bg-indigo-500 transition-all"
      >
        <Settings size={24} />
      </button>
    );
  }

  return (
    <div className="fixed top-0 right-0 h-full w-80 bg-slate-900/95 dark:bg-slate-900/98 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 p-6 overflow-y-auto transition-all">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings size={20} className="text-indigo-400" />
          Simulator
        </h2>
        <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
          <X size={24} />
        </button>
      </div>

      <div className="space-y-6">
        {/* Theme Switch */}
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 block">Visual Theme</label>
          <div className="flex bg-slate-950 p-1 rounded-xl gap-1">
            <button 
              onClick={() => setTempProfile({...tempProfile, theme: 'light'})}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${tempProfile.theme === 'light' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-300'}`}
            >
              <Sun size={14} /> Light
            </button>
            <button 
              onClick={() => setTempProfile({...tempProfile, theme: 'dark'})}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${tempProfile.theme === 'dark' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-300'}`}
            >
              <Moon size={14} /> Dark
            </button>
          </div>
        </div>

        {/* Presets */}
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 block">Global Personas</label>
          <div className="grid grid-cols-1 gap-2">
            {presets.map((p) => (
              <button
                key={p.name}
                onClick={() => loadPreset(p)}
                className="text-left px-4 py-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-white/5 hover:border-indigo-500/50 transition-all group"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-200">{p.name}</span>
                  <ChevronRight size={14} className="text-slate-500 group-hover:text-indigo-400" />
                </div>
              </button>
            ))}
          </div>
        </div>

        <hr className="border-white/10" />

        {/* Manual Controls */}
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Referrer URL</label>
          <input 
            type="text" 
            value={tempProfile.referrer}
            onChange={(e) => setTempProfile({...tempProfile, referrer: e.target.value})}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Search Query</label>
          <textarea 
            value={tempProfile.searchQuery}
            onChange={(e) => setTempProfile({...tempProfile, searchQuery: e.target.value})}
            rows={2}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Country</label>
                <input 
                    type="text" 
                    value={tempProfile.country}
                    onChange={(e) => setTempProfile({...tempProfile, country: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
            </div>
            <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">City / State</label>
                <input 
                    type="text" 
                    value={tempProfile.location}
                    onChange={(e) => setTempProfile({...tempProfile, location: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
            </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Persona</label>
          <input 
            type="text" 
            value={tempProfile.persona}
            onChange={(e) => setTempProfile({...tempProfile, persona: e.target.value})}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <button 
          onClick={handleApply}
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
            loading 
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
          }`}
        >
          {loading ? (
            <>
              <RefreshCw size={18} className="animate-spin" />
              Generating...
            </>
          ) : (
            'Apply & Optimize'
          )}
        </button>
      </div>

      <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-white/5">
        <p className="text-[10px] text-slate-400 leading-relaxed text-center italic">
          Powered by Gemini 2.5 • Adaptive Real-Time Personalization
        </p>
      </div>
    </div>
  );
};

export default ControlPanel;
