import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Plus, 
  Globe, 
  ShieldCheck, 
  User as UserIcon, 
  LogIn, 
  LogOut, 
  Check, 
  Menu, 
  X,
  Trophy,
  GraduationCap,
  Newspaper,
  Video,
  Image as ImageIcon,
  Home
} from 'lucide-react';
import { User, Language, SectionType } from '../types';
import { languageNames, getTranslation } from '../utils/translations';
import { store } from '../services/storage';

interface HeaderProps {
  currentSection: SectionType;
  onNavigate: (section: SectionType) => void;
  currentUser: User | null;
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenPublish: () => void;
  onOpenAuth: () => void;
  unreadCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentSection,
  onNavigate,
  currentUser,
  currentLang,
  onLanguageChange,
  onOpenPublish,
  onOpenAuth,
  unreadCount
}) => {
  const t = getTranslation(currentLang);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { section: SectionType; label: string; icon: React.ReactNode }[] = [
    { section: 'home', label: t.sections.home, icon: <Home className="w-4 h-4" /> },
    { section: 'sports', label: t.sections.sports, icon: <Trophy className="w-4 h-4" /> },
    { section: 'education', label: t.sections.education, icon: <GraduationCap className="w-4 h-4" /> },
    { section: 'general', label: t.sections.general, icon: <Newspaper className="w-4 h-4" /> },
    { section: 'videos', label: t.sections.videos, icon: <Video className="w-4 h-4" /> },
    { section: 'photos', label: t.sections.photos, icon: <ImageIcon className="w-4 h-4" /> }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-purple-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Strict Top Bar Contract: 3 zones separated by gap-8 */}
        <div className="flex items-center justify-between gap-8 h-16">
          
          {/* Zone 1: Brand Wordmark (one line, display font) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 group text-left focus:outline-none"
              aria-label="DAD Online Home"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-700 to-violet-500 flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-purple-600/20 group-hover:scale-105 transition-transform">
                D
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                  DAD <span className="text-purple-600 dark:text-purple-400">Online</span>
                </span>
              </div>
            </button>
          </div>

          {/* Zone 2: 4-5 Navigation Links (single line, subtle hover underlines) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navLinks.map((item) => {
              const isActive = currentSection === item.section;
              return (
                <button
                  key={item.section}
                  onClick={() => onNavigate(item.section)}
                  className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive 
                      ? 'border-purple-600 text-purple-700 dark:text-purple-400 font-semibold' 
                      : 'border-transparent hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions (Search, Language, Notifications, Publish, Profile) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Trigger */}
            <button
              onClick={() => onNavigate('search')}
              className={`p-2 rounded-xl transition-colors ${
                currentSection === 'search' 
                  ? 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={t.sections.search}
              aria-label={t.sections.search}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-xl bg-purple-50 dark:bg-slate-800 text-purple-800 dark:text-purple-300 border border-purple-200/60 dark:border-slate-700 hover:bg-purple-100 transition-colors"
                title={t.common.selectLanguage}
                aria-label={t.common.selectLanguage}
              >
                <Globe className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="uppercase">{currentLang}</span>
              </button>

              {langMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setLangMenuOpen(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 shadow-xl shadow-purple-950/10 z-50 py-1.5 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                      {t.common.language}
                    </div>
                    {(Object.keys(languageNames) as Language[]).map((langKey) => {
                      const item = languageNames[langKey];
                      const isSelected = currentLang === langKey;
                      return (
                        <button
                          key={langKey}
                          onClick={() => {
                            onLanguageChange(langKey);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors ${
                            isSelected 
                              ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300' 
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{item.flag}</span>
                            <span>{item.native}</span>
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-purple-600" />}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Notifications Trigger */}
            <button
              onClick={() => onNavigate('notifications')}
              className={`relative p-2 rounded-xl transition-colors ${
                currentSection === 'notifications' 
                  ? 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={t.sections.notifications}
              aria-label={t.sections.notifications}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                  {unreadCount > 9 ? '9+' : ''}
                </span>
              )}
            </button>

            {/* Admin Dashboard shortcut if user is Admin */}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => onNavigate('admin')}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  currentSection === 'admin'
                    ? 'bg-purple-700 text-white shadow-sm'
                    : 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 hover:bg-purple-200'
                }`}
                title={t.sections.admin}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t.sections.admin}</span>
              </button>
            )}

            {/* Publish CTA Button */}
            <button
              onClick={onOpenPublish}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-purple-700 hover:bg-purple-800 rounded-xl shadow-md shadow-purple-700/25 active:scale-95 transition-all whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{t.common.publishBtn}</span>
            </button>

            {/* User Profile / Auth Button */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-purple-400 transition-all focus:outline-none"
                  aria-label="User profile options"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.displayName}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-purple-200"
                  />
                </button>

                {userMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setUserMenuOpen(false)} 
                    />
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 shadow-xl shadow-purple-950/10 z-50 py-2 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {currentUser.displayName}
                        </p>
                        <p className="text-xs text-purple-600 dark:text-purple-400 capitalize">
                          {currentUser.role}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          onNavigate('profile');
                          setUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <UserIcon className="w-4 h-4 text-purple-600" />
                        <span>{t.sections.profile}</span>
                      </button>

                      {currentUser.role === 'admin' && (
                        <button
                          onClick={() => {
                            onNavigate('admin');
                            setUserMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-purple-600" />
                          <span>{t.sections.admin}</span>
                        </button>
                      )}

                      <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                      <button
                        onClick={() => {
                          store.setCurrentUser(null);
                          setUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t.common.logoutBtn}</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl border border-purple-200 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.common.loginBtn}</span>
              </button>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-purple-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-1 animate-in slide-in-from-top-2 duration-150">
          {navLinks.map((item) => {
            const isActive = currentSection === item.section;
            return (
              <button
                key={item.section}
                onClick={() => {
                  onNavigate(item.section);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="text-purple-600">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}

          {currentUser?.role === 'admin' && (
            <button
              onClick={() => {
                onNavigate('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-purple-800 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/40"
            >
              <ShieldCheck className="w-5 h-5 text-purple-600" />
              <span>{t.sections.admin}</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
