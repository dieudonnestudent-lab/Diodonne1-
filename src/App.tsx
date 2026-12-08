import React, { useState, useEffect } from 'react';
import { 
  SectionType, 
  Language, 
  User, 
  Post 
} from './types';
import { store } from './services/storage';
import { getTranslation } from './utils/translations';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { SectionView } from './components/SectionView';
import { SearchView } from './components/SearchView';
import { NotificationsView } from './components/NotificationsView';
import { UserProfileView } from './components/UserProfileView';
import { AdminDashboard } from './components/AdminDashboard';
import { PublishModal } from './components/PublishModal';
import { AuthModal } from './components/AuthModal';
import { ReportModal } from './components/ReportModal';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [currentSection, setCurrentSection] = useState<SectionType>('home');
  const [currentLang, setCurrentLang] = useState<Language>(store.getLanguage());
  const [currentUser, setCurrentUser] = useState<User | null>(store.getCurrentUser());
  const [unreadCount, setUnreadCount] = useState<number>(0);

  // Modals state
  const [publishOpen, setPublishOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [reportingPost, setReportingPost] = useState<Post | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);

  // Sync with store changes
  useEffect(() => {
    const updateState = () => {
      setCurrentUser(store.getCurrentUser());
      setCurrentLang(store.getLanguage());
      const user = store.getCurrentUser();
      if (user) {
        const notifs = store.getNotifications(user.id);
        setUnreadCount(notifs.filter(n => !n.read).length);
      } else {
        setUnreadCount(0);
      }
    };

    updateState();
    const unsubscribe = store.subscribe(updateState);
    return () => unsubscribe();
  }, []);

  const handleLanguageChange = (lang: Language) => {
    store.setLanguage(lang);
    setCurrentLang(lang);
  };

  const t = getTranslation(currentLang);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-purple-200 selection:text-purple-900">
      
      {/* Top Bar Navigation */}
      <Header
        currentSection={currentSection}
        onNavigate={(sec) => {
          setCurrentSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentUser={currentUser}
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onOpenPublish={() => setPublishOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        unreadCount={unreadCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-20 lg:pb-12">
        {currentSection === 'home' && (
          <HomeView
            currentUser={currentUser}
            currentLang={currentLang}
            onNavigate={(sec) => {
              setCurrentSection(sec);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAuth={() => setAuthOpen(true)}
            onOpenPublish={() => setPublishOpen(true)}
            onOpenReport={(post) => setReportingPost(post)}
            onSelectPhoto={(url) => setPreviewPhoto(url)}
          />
        )}

        {(currentSection === 'sports' || 
          currentSection === 'education' || 
          currentSection === 'general' || 
          currentSection === 'videos' || 
          currentSection === 'photos') && (
          <SectionView
            section={currentSection}
            currentUser={currentUser}
            currentLang={currentLang}
            onOpenAuth={() => setAuthOpen(true)}
            onOpenPublish={() => setPublishOpen(true)}
            onOpenReport={(post) => setReportingPost(post)}
            onSelectPhoto={(url) => setPreviewPhoto(url)}
          />
        )}

        {currentSection === 'search' && (
          <SearchView
            currentUser={currentUser}
            currentLang={currentLang}
            onOpenAuth={() => setAuthOpen(true)}
            onOpenReport={(post) => setReportingPost(post)}
            onSelectPhoto={(url) => setPreviewPhoto(url)}
          />
        )}

        {currentSection === 'notifications' && (
          <NotificationsView
            currentUser={currentUser}
            currentLang={currentLang}
            onOpenAuth={() => setAuthOpen(true)}
            onNavigateToPost={() => {
              setCurrentSection('home');
            }}
          />
        )}

        {currentSection === 'profile' && (
          <UserProfileView
            currentUser={currentUser}
            currentLang={currentLang}
            onOpenAuth={() => setAuthOpen(true)}
            onOpenReport={(post) => setReportingPost(post)}
            onSelectPhoto={(url) => setPreviewPhoto(url)}
          />
        )}

        {currentSection === 'admin' && (
          currentUser?.role === 'admin' ? (
            <AdminDashboard
              currentUser={currentUser}
              currentLang={currentLang}
              onViewPost={() => setCurrentSection('home')}
            />
          ) : (
            <div className="max-w-md mx-auto my-12 p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800">
              <ShieldCheck className="w-12 h-12 text-purple-600 mx-auto mb-3" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Admin Privileges Required
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                You are currently signed in as a community member. Switch to the Admin account to moderate posts and manage categories.
              </p>
              <button
                onClick={() => {
                  store.setCurrentUser(store.getUsers().find(u => u.role === 'admin') || null);
                }}
                className="mt-4 px-6 py-2.5 rounded-xl bg-purple-700 text-white text-xs font-semibold hover:bg-purple-800"
              >
                Switch to Admin Demo Account
              </button>
            </div>
          )
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <BottomNav
        currentSection={currentSection}
        onNavigate={(sec) => {
          setCurrentSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentLang={currentLang}
      />

      {/* Global Modals */}
      <PublishModal
        isOpen={publishOpen}
        onClose={() => setPublishOpen(false)}
        currentUser={currentUser}
        currentLang={currentLang}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        currentLang={currentLang}
      />

      <ReportModal
        post={reportingPost}
        currentUser={currentUser}
        currentLang={currentLang}
        onClose={() => setReportingPost(null)}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <PhotoLightbox
        imageUrl={previewPhoto}
        onClose={() => setPreviewPhoto(null)}
      />

      {/* Clean Editorial Footer */}
      <footer className="hidden lg:block border-t border-purple-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-500 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-base text-slate-900 dark:text-white">
              DAD <span className="text-purple-600">Online</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Multilingual Social News &amp; Educational Platform</span>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentSection('sports')} className="hover:text-purple-600">Sports</button>
            <button onClick={() => setCurrentSection('education')} className="hover:text-purple-600">Education</button>
            <button onClick={() => setCurrentSection('general')} className="hover:text-purple-600">General News</button>
            <button onClick={() => setCurrentSection('videos')} className="hover:text-purple-600">Videos</button>
            <button onClick={() => setCurrentSection('photos')} className="hover:text-purple-600">Photos</button>
            {currentUser?.role === 'admin' && (
              <button onClick={() => setCurrentSection('admin')} className="font-semibold text-purple-700 dark:text-purple-400">
                Editorial Control
              </button>
            )}
          </div>

          <div>
            &copy; {new Date().getFullYear()} DAD Online. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
