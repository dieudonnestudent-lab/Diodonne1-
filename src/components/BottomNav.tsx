import React from 'react';
import { Home, Trophy, GraduationCap, Video, User as UserIcon } from 'lucide-react';
import { SectionType, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface BottomNavProps {
  currentSection: SectionType;
  onNavigate: (section: SectionType) => void;
  currentLang: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentSection,
  onNavigate,
  currentLang
}) => {
  const t = getTranslation(currentLang);

  const tabs: { section: SectionType; label: string; icon: React.ReactNode }[] = [
    { section: 'home', label: t.sections.home, icon: <Home className="w-5 h-5" /> },
    { section: 'sports', label: t.sections.sports, icon: <Trophy className="w-5 h-5" /> },
    { section: 'education', label: t.sections.education, icon: <GraduationCap className="w-5 h-5" /> },
    { section: 'videos', label: t.sections.videos, icon: <Video className="w-5 h-5" /> },
    { section: 'profile', label: t.sections.profile, icon: <UserIcon className="w-5 h-5" /> }
  ];

  return (
    <nav 
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-purple-100 dark:border-slate-800 pb-safe shadow-[0_-4px_16px_rgba(109,40,217,0.06)]"
    >
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-1">
        {tabs.map((tab) => {
          const isActive = currentSection === tab.section;
          return (
            <button
              key={tab.section}
              onClick={() => onNavigate(tab.section)}
              className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] py-1 px-1 transition-all select-none ${
                isActive 
                  ? 'text-purple-700 dark:text-purple-400 font-semibold' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-purple-100 dark:bg-purple-950/80 scale-105' : ''}`}>
                {tab.icon}
              </div>
              <span className="text-[10px] leading-tight tracking-tight mt-0.5 truncate max-w-[62px]">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
