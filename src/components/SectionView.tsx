import React, { useState, useMemo } from 'react';
import { 
  Trophy, 
  GraduationCap, 
  Newspaper, 
  Video, 
  Image as ImageIcon, 
  Plus, 
  Filter 
} from 'lucide-react';
import { Post, User, Language, SectionType } from '../types';
import { getTranslation } from '../utils/translations';
import { store } from '../services/storage';
import { FeedItem } from './FeedItem';

interface SectionViewProps {
  section: 'sports' | 'education' | 'general' | 'videos' | 'photos';
  currentUser: User | null;
  currentLang: Language;
  onOpenAuth: () => void;
  onOpenPublish: () => void;
  onOpenReport: (post: Post) => void;
  onSelectPhoto?: (url: string) => void;
}

export const SectionView: React.FC<SectionViewProps> = ({
  section,
  currentUser,
  currentLang,
  onOpenAuth,
  onOpenPublish,
  onOpenReport,
  onSelectPhoto
}) => {
  const t = getTranslation(currentLang);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>('all');

  const allCategories = store.getCategories();
  const sectionCategories = allCategories.filter(c => c.section === section);

  const posts = store.getPosts();

  const filteredPosts = useMemo(() => {
    return posts.filter(p => {
      if (p.status !== 'approved') return false;
      if (p.section !== section) return false;
      if (selectedCategorySlug !== 'all') {
        const cat = allCategories.find(c => c.slug === selectedCategorySlug);
        if (cat && p.categoryId !== cat.id) return false;
      }
      return true;
    });
  }, [posts, section, selectedCategorySlug, allCategories]);

  const getSectionMetadata = () => {
    switch (section) {
      case 'sports':
        return {
          title: t.sections.sports,
          subtitle: 'Rwanda Premier League, Basketball Africa League (BAL), Tour du Rwanda, and continental athletics.',
          icon: <Trophy className="w-6 h-6 text-purple-600" />
        };
      case 'education':
        return {
          title: t.sections.education,
          subtitle: 'Academic curricula, STEM breakthroughs, university admission alerts, and international scholarship grants.',
          icon: <GraduationCap className="w-6 h-6 text-purple-600" />
        };
      case 'general':
        return {
          title: t.sections.general,
          subtitle: 'In-depth social journalism, smart city infrastructure, civic innovations, and regional development.',
          icon: <Newspaper className="w-6 h-6 text-purple-600" />
        };
      case 'videos':
        return {
          title: t.sections.videos,
          subtitle: 'Match highlights, recorded masterclasses, investigative reports, and community documentaries.',
          icon: <Video className="w-6 h-6 text-purple-600" />
        };
      case 'photos':
        return {
          title: t.sections.photos,
          subtitle: 'High-definition photojournalism capturing Rwanda’s culture, campus vitality, and scenic moments.',
          icon: <ImageIcon className="w-6 h-6 text-purple-600" />
        };
    }
  };

  const meta = getSectionMetadata();

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      
      {/* Section Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-purple-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60">
              {meta.icon}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
              {meta.title}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl leading-relaxed">
            {meta.subtitle}
          </p>
        </div>

        <button
          onClick={onOpenPublish}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-semibold shadow-md shadow-purple-700/20 active:scale-95 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.common.publishBtn}</span>
        </button>
      </div>

      {/* Sub-Category Filter Buttons (Segmented Controls) */}
      {sectionCategories.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedCategorySlug('all')}
            className={`px-3.5 py-2 rounded-xl font-medium whitespace-nowrap transition-colors ${
              selectedCategorySlug === 'all'
                ? 'bg-purple-700 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-purple-100 dark:border-slate-800 hover:bg-purple-50'
            }`}
          >
            {t.common.all}
          </button>
          {sectionCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategorySlug(cat.slug)}
              className={`px-3.5 py-2 rounded-xl font-medium whitespace-nowrap transition-colors ${
                selectedCategorySlug === cat.slug
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-purple-100 dark:border-slate-800 hover:bg-purple-50'
              }`}
            >
              {cat.name[currentLang] || cat.name.en}
            </button>
          ))}
        </div>
      )}

      {/* Feed List */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {t.common.emptyFeed}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Be the first to submit a verified story to this section!
            </p>
            <button
              onClick={onOpenPublish}
              className="mt-4 px-4 py-2 bg-purple-700 text-white rounded-xl text-xs font-semibold hover:bg-purple-800"
            >
              {t.common.publishBtn}
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <FeedItem
              key={post.id}
              post={post}
              currentUser={currentUser}
              currentLang={currentLang}
              onOpenAuth={onOpenAuth}
              onOpenReport={onOpenReport}
              onSelectPhoto={onSelectPhoto}
            />
          ))
        )}
      </div>
    </div>
  );
};
