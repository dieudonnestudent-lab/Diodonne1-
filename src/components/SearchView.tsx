import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, Filter, X, Sparkles, BookOpen, Trophy, Video, Image as ImageIcon } from 'lucide-react';
import { Post, User, Language, MediaType } from '../types';
import { getTranslation } from '../utils/translations';
import { store } from '../services/storage';
import { FeedItem } from './FeedItem';

interface SearchViewProps {
  currentUser: User | null;
  currentLang: Language;
  onOpenAuth: () => void;
  onOpenReport: (post: Post) => void;
  onSelectPhoto?: (url: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  currentUser,
  currentLang,
  onOpenAuth,
  onOpenReport,
  onSelectPhoto
}) => {
  const t = getTranslation(currentLang);
  const [query, setQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState<'all' | 'sports' | 'education' | 'general' | 'videos' | 'photos'>('all');
  const [selectedMediaType, setSelectedMediaType] = useState<'all' | MediaType>('all');
  const [selectedLang, setSelectedLang] = useState<'all' | Language>('all');

  const allPosts = store.getPosts();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPosts.filter((post) => {
      // Must be approved for public search
      if (post.status !== 'approved') return false;

      // Section filter
      if (selectedSection !== 'all' && post.section !== selectedSection) {
        return false;
      }

      // Media type filter
      if (selectedMediaType !== 'all' && post.mediaType !== selectedMediaType) {
        return false;
      }

      // Language filter
      if (selectedLang !== 'all' && post.language !== selectedLang) {
        return false;
      }

      // Query filter
      if (!q) return true;
      const matchTitle = post.title.toLowerCase().includes(q);
      const matchContent = post.content.toLowerCase().includes(q);
      const matchAuthor = post.authorName.toLowerCase().includes(q);
      const matchTags = post.tags?.some(tag => tag.toLowerCase().includes(q));

      return matchTitle || matchContent || matchAuthor || matchTags;
    });
  }, [allPosts, query, selectedSection, selectedMediaType, selectedLang]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
      
      {/* Search Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-purple-100 dark:border-slate-800 shadow-sm space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <SearchIcon className="w-5 h-5 text-purple-600" />
            <span>{t.sections.search}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Explore verified social news, educational resources, sports updates, and videos on DAD Online.
          </p>
        </div>

        {/* Search Bar Input */}
        <div className="relative">
          <SearchIcon className="w-5 h-5 text-purple-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full pl-12 pr-10 py-3.5 text-xs sm:text-sm rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-purple-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-inner"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Section Filters (Functional Button Segmented Controls) */}
        <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap mr-1">
              Section:
            </span>
            {(['all', 'sports', 'education', 'general', 'videos', 'photos'] as const).map((sec) => (
              <button
                key={sec}
                onClick={() => setSelectedSection(sec)}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-colors ${
                  selectedSection === sec
                    ? 'bg-purple-700 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {sec === 'all' ? t.common.all : t.sections[sec]}
              </button>
            ))}
          </div>

          {/* Media Format Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap mr-1">
              Media:
            </span>
            {(['all', 'text', 'photo', 'video'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMediaType(m)}
                className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedMediaType === m
                    ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 border border-purple-300'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {m === 'all' ? t.common.all : m === 'photo' ? t.common.photos : m === 'video' ? t.common.videos : t.common.text}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span>{results.length} results found</span>
          {query && <span>Query: "{query}"</span>}
        </div>

        {results.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800">
            <SearchIcon className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {t.common.noResults}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Try searching with keywords like "Rwanda", "STEM", "Football", "BAL", or "Kigali".
            </p>
          </div>
        ) : (
          results.map((post) => (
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
