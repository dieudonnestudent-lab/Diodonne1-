import React, { useState } from 'react';
import { 
  User, 
  Language, 
  Post, 
  UserRole 
} from '../types';
import { getTranslation } from '../utils/translations';
import { store, INITIAL_USERS } from '../services/storage';
import { FeedItem } from './FeedItem';
import { 
  ShieldCheck, 
  MapPin, 
  Calendar, 
  Users, 
  Edit3, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Bookmark, 
  LogOut,
  RefreshCw
} from 'lucide-react';

interface UserProfileViewProps {
  currentUser: User | null;
  targetUser?: User | null;
  currentLang: Language;
  onOpenAuth: () => void;
  onOpenReport: (post: Post) => void;
  onSelectPhoto?: (url: string) => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  currentUser,
  targetUser,
  currentLang,
  onOpenAuth,
  onOpenReport,
  onSelectPhoto
}) => {
  const t = getTranslation(currentLang);
  const activeUser = targetUser || currentUser;
  const isOwnProfile = !targetUser || (currentUser && targetUser.id === currentUser.id);

  const [activeTab, setActiveTab] = useState<'approved' | 'pending' | 'rejected' | 'bookmarks'>('approved');
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(activeUser?.displayName || '');
  const [editBio, setEditBio] = useState(activeUser?.bio || '');
  const [editLocation, setEditLocation] = useState(activeUser?.location || '');

  if (!activeUser) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800 my-8">
        <Users className="w-12 h-12 text-purple-600 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Profile Not Available
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Please sign in to view your profile, manage submitted stories, and track reviews.
        </p>
        <button
          onClick={onOpenAuth}
          className="mt-4 px-6 py-2.5 bg-purple-700 text-white rounded-xl text-xs font-semibold hover:bg-purple-800"
        >
          {t.common.loginBtn}
        </button>
      </div>
    );
  }

  const allPosts = store.getPosts();
  const userPosts = allPosts.filter(p => p.authorId === activeUser.id);
  const approvedPosts = userPosts.filter(p => p.status === 'approved');
  const pendingPosts = userPosts.filter(p => p.status === 'pending');
  const rejectedPosts = userPosts.filter(p => p.status === 'rejected');
  const bookmarkedPosts = allPosts.filter(p => p.bookmarks?.includes(activeUser.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    const updated: User = {
      ...currentUser,
      displayName: editName.trim() || currentUser.displayName,
      bio: editBio.trim() || currentUser.bio,
      location: editLocation.trim() || currentUser.location
    };
    store.updateUser(updated);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800 p-6 sm:p-8 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900" />
        
        <div className="relative pt-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <img
              src={activeUser.avatar}
              alt={activeUser.displayName}
              referrerPolicy="no-referrer"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-white dark:border-slate-900 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
                  {activeUser.displayName}
                </h1>
                {activeUser.role === 'admin' && (
                  <span title="Administrator" className="text-purple-600">
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                )}
              </div>
              <p className="text-xs text-purple-700 dark:text-purple-400 font-medium">
                @{activeUser.username} · <span className="capitalize">{activeUser.role}</span>
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            {isOwnProfile ? (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 hover:bg-purple-100 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{t.profile.editProfile}</span>
                </button>
                <button
                  onClick={() => store.setCurrentUser(null)}
                  className="p-2 text-xs font-semibold rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                  title={t.common.logoutBtn}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : currentUser ? (
              <button
                onClick={() => store.toggleFollow(currentUser.id, activeUser.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors ${
                  currentUser.following.includes(activeUser.id)
                    ? 'bg-slate-100 text-slate-700'
                    : 'bg-purple-700 text-white hover:bg-purple-800'
                }`}
              >
                {currentUser.following.includes(activeUser.id) ? t.common.following : t.common.follow}
              </button>
            ) : null}
          </div>
        </div>

        {/* Bio and metadata */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {activeUser.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            {activeUser.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-purple-600" />
                <span>{activeUser.location}</span>
              </span>
            )}
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-purple-600" />
              <span className="font-bold tabular-nums text-slate-700 dark:text-slate-300">
                {activeUser.followers?.length || 0}
              </span> {t.common.followers}
            </span>
            <span>
              <span className="font-bold tabular-nums text-slate-700 dark:text-slate-300">
                {activeUser.following?.length || 0}
              </span> {t.common.following}
            </span>
          </div>

          {/* Quick Account Switcher for reviewers */}
          {isOwnProfile && (
            <div className="mt-2 pt-3 border-t border-purple-50 dark:border-slate-800/80 flex items-center gap-2 overflow-x-auto text-xs">
              <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap flex items-center gap-1">
                <RefreshCw className="w-3 h-3 text-purple-600" /> Switch demo role:
              </span>
              {INITIAL_USERS.map((usr) => (
                <button
                  key={usr.id}
                  onClick={() => store.setCurrentUser(usr)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    usr.id === currentUser?.id
                      ? 'bg-purple-700 text-white'
                      : 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 hover:bg-purple-100'
                  }`}
                >
                  {usr.displayName.split(' ')[0]} ({usr.role})
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs for user stories */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-x-auto">
        <button
          onClick={() => setActiveTab('approved')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
            activeTab === 'approved'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{t.profile.approvedPosts} ({approvedPosts.length})</span>
        </button>

        {isOwnProfile && (
          <>
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
                activeTab === 'pending'
                  ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{t.profile.pendingPosts} ({pendingPosts.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('rejected')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
                activeTab === 'rejected'
                  ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <XCircle className="w-4 h-4" />
              <span>{t.profile.rejectedPosts} ({rejectedPosts.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('bookmarks')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
                activeTab === 'bookmarks'
                  ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>{t.profile.savedPosts} ({bookmarkedPosts.length})</span>
            </button>
          </>
        )}
      </div>

      {/* Post feed matching selected tab */}
      <div className="space-y-4">
        {activeTab === 'approved' && (
          approvedPosts.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl text-xs text-slate-400">
              No approved publications yet.
            </div>
          ) : (
            approvedPosts.map((post) => (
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
          )
        )}

        {activeTab === 'pending' && (
          pendingPosts.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl text-xs text-slate-400">
              No posts awaiting review.
            </div>
          ) : (
            pendingPosts.map((post) => (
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
          )
        )}

        {activeTab === 'rejected' && (
          rejectedPosts.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl text-xs text-slate-400">
              No declined posts.
            </div>
          ) : (
            rejectedPosts.map((post) => (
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
          )
        )}

        {activeTab === 'bookmarks' && (
          bookmarkedPosts.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl text-xs text-slate-400">
              No saved publications.
            </div>
          ) : (
            bookmarkedPosts.map((post) => (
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
          )
        )}
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.profile.editProfile}
            </h3>
            <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.profile.bio}
                </label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  placeholder="Kigali, Rwanda"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1.5 font-semibold text-slate-600 rounded-lg"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 font-semibold rounded-lg bg-purple-700 text-white"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
