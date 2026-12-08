import React from 'react';
import { 
  Sparkles, 
  Trophy, 
  GraduationCap, 
  Newspaper, 
  Video, 
  Image as ImageIcon, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  Eye,
  Plus
} from 'lucide-react';
import { Post, User, Language, SectionType } from '../types';
import { getTranslation } from '../utils/translations';
import { store } from '../services/storage';
import { FeedItem } from './FeedItem';

interface HomeViewProps {
  currentUser: User | null;
  currentLang: Language;
  onNavigate: (section: SectionType) => void;
  onOpenAuth: () => void;
  onOpenPublish: () => void;
  onOpenReport: (post: Post) => void;
  onSelectPhoto?: (url: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  currentUser,
  currentLang,
  onNavigate,
  onOpenAuth,
  onOpenPublish,
  onOpenReport,
  onSelectPhoto
}) => {
  const t = getTranslation(currentLang);
  const posts = store.getPosts();

  const approvedPosts = posts.filter(p => p.status === 'approved');
  const featuredPost = approvedPosts.find(p => p.isFeatured) || approvedPosts[0];
  const feedPosts = approvedPosts.filter(p => p.id !== featuredPost?.id);

  const pendingCount = posts.filter(p => p.status === 'pending').length;
  const userPendingCount = currentUser 
    ? posts.filter(p => p.authorId === currentUser.id && p.status === 'pending').length
    : 0;

  const quickChannels = [
    {
      section: 'sports' as SectionType,
      title: t.sections.sports,
      desc: 'RPL, BAL & Cycling',
      image: '/src/assets/images/sports_stadium_action_1796736057104.jpg',
      icon: <Trophy className="w-4 h-4 text-purple-600" />
    },
    {
      section: 'education' as SectionType,
      title: t.sections.education,
      desc: 'STEM & Scholarships',
      image: '/src/assets/images/education_stem_students_1796736056498.jpg',
      icon: <GraduationCap className="w-4 h-4 text-purple-600" />
    },
    {
      section: 'general' as SectionType,
      title: t.sections.general,
      desc: 'City & Society',
      image: '/src/assets/images/kigali_modern_cityscape_1796736056528.jpg',
      icon: <Newspaper className="w-4 h-4 text-purple-600" />
    },
    {
      section: 'videos' as SectionType,
      title: t.sections.videos,
      desc: 'Highlights & Classes',
      image: '/src/assets/images/sports_stadium_action_1796736057104.jpg',
      icon: <Video className="w-4 h-4 text-purple-600" />
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-6">
      
      {/* Editorial Notice for Admin / User if items in queue */}
      {currentUser?.role === 'admin' && pendingCount > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-center justify-between text-xs text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong className="font-bold">{pendingCount} community submissions</strong> are waiting in the editorial review queue.
            </span>
          </div>
          <button
            onClick={() => onNavigate('admin')}
            className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shrink-0 transition-colors"
          >
            Review Now
          </button>
        </div>
      )}

      {userPendingCount > 0 && (
        <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 text-xs text-purple-900 dark:text-purple-200 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-600 shrink-0" />
            <span>You have {userPendingCount} publication(s) currently being verified by DAD Online editors.</span>
          </span>
          <button
            onClick={() => onNavigate('profile')}
            className="font-bold text-purple-700 hover:underline shrink-0 ml-2"
          >
            View Status
          </button>
        </div>
      )}

      {/* Featured Editorial Hero Article */}
      {featuredPost && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800 shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Visual media slot with measured contrast scrim */}
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] bg-slate-950 overflow-hidden">
              <img
                src={featuredPost.mediaUrls?.[0] || '/src/assets/images/hero_dad_broadcast_1796736056752.jpg'}
                alt={featuredPost.title}
                referrerPolicy="no-referrer"
                onClick={() => onSelectPhoto && onSelectPhoto(featuredPost.mediaUrls?.[0] || '/src/assets/images/hero_dad_broadcast_1796736056752.jpg')}
                className="w-full h-full object-cover cursor-pointer hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent lg:hidden" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-600/90 text-white text-xs font-bold backdrop-blur-sm shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DAD Online Spotlight</span>
              </div>
            </div>

            {/* Editorial Content Column */}
            <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between space-y-4">
              <div>
                {/* Zero-Pill unboxed metadata */}
                <div className="flex items-center gap-2 text-xs text-purple-700 dark:text-purple-400 font-semibold mb-2">
                  <span className="capitalize">{featuredPost.section}</span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase">{featuredPost.language}</span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Eye className="w-3 h-3" />
                    <span className="tabular-nums">{featuredPost.views}</span>
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold font-display text-slate-900 dark:text-white leading-snug">
                  {featuredPost.title}
                </h2>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">
                  {featuredPost.excerpt}
                </p>
              </div>

              {/* Author footer and CTA */}
              <div className="pt-4 border-t border-purple-50 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={featuredPost.authorAvatar}
                    alt={featuredPost.authorName}
                    className="w-8 h-8 rounded-full object-cover border border-purple-200"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {featuredPost.authorName}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Editorial Director
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate(featuredPost.section as SectionType)}
                  className="flex items-center gap-1 text-xs font-bold text-purple-700 dark:text-purple-400 hover:text-purple-800"
                >
                  <span>{t.common.readMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Explore Channels Grid */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <span>Explore DAD Online Channels</span>
          </h3>
          <span className="text-xs text-slate-400">Multilingual Sections</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickChannels.map((ch) => (
            <button
              key={ch.section}
              onClick={() => onNavigate(ch.section)}
              className="group text-left bg-white dark:bg-slate-900 p-3 sm:p-3.5 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-xs hover:border-purple-300 hover:shadow-md transition-all flex flex-col justify-between h-36 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-25 transition-opacity" style={{ backgroundImage: `url(${ch.image})` }} />
              <div className="relative z-10 flex items-center justify-between">
                <div className="p-2 rounded-xl bg-purple-50 dark:bg-slate-800 shadow-xs">
                  {ch.icon}
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-600 transition-colors" />
              </div>
              <div className="relative z-10">
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                  {ch.title}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {ch.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Community Stories Feed */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.common.latest}
          </h3>
          <button
            onClick={onOpenPublish}
            className="flex items-center gap-1 text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.common.publishBtn}</span>
          </button>
        </div>

        <div className="space-y-4">
          {feedPosts.map((post) => (
            <FeedItem
              key={post.id}
              post={post}
              currentUser={currentUser}
              currentLang={currentLang}
              onOpenAuth={onOpenAuth}
              onOpenReport={onOpenReport}
              onSelectPhoto={onSelectPhoto}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
