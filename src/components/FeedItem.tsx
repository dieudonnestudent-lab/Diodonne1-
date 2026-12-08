import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Share2, 
  Send, 
  MoreHorizontal, 
  AlertTriangle, 
  Check, 
  UserPlus, 
  UserCheck, 
  Play,
  Volume2,
  VolumeX,
  Clock,
  Eye,
  ShieldCheck,
  Clock3
} from 'lucide-react';
import { Post, User, Language, Comment } from '../types';
import { getTranslation } from '../utils/translations';
import { store } from '../services/storage';

interface FeedItemProps {
  post: Post;
  currentUser: User | null;
  currentLang: Language;
  onOpenAuth: () => void;
  onOpenReport: (post: Post) => void;
  onSelectPhoto?: (url: string) => void;
}

export const FeedItem: React.FC<FeedItemProps> = ({
  post,
  currentUser,
  currentLang,
  onOpenAuth,
  onOpenReport,
  onSelectPhoto
}) => {
  const t = getTranslation(currentLang);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [imageError, setImageError] = useState(false);

  const isLiked = currentUser ? post.likes.includes(currentUser.id) : false;
  const isBookmarked = currentUser ? post.bookmarks.includes(currentUser.id) : false;
  const isFollowing = currentUser 
    ? currentUser.following.includes(post.authorId)
    : false;
  const isOwnPost = currentUser?.id === post.authorId;

  const comments = store.getComments(post.id);

  const handleLike = () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    store.toggleLike(post.id, currentUser.id);
  };

  const handleBookmark = () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    store.toggleBookmark(post.id, currentUser.id);
  };

  const handleFollow = () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    store.toggleFollow(currentUser.id, post.authorId);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    store.addComment(post.id, currentUser, commentText.trim());
    setCommentText('');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${window.location.origin}#${post.id}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Format relative timestamp
  const formatTime = (dateStr: string) => {
    try {
      const diffMs = Date.now() - new Date(dateStr).getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      if (diffHours < 1) return 'Just now';
      if (diffHours < 24) return `${diffHours}h ago`;
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    } catch {
      return 'Recently';
    }
  };

  return (
    <article className="bg-white dark:bg-slate-900 rounded-2xl border border-purple-100/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      
      {/* Moderation Status banner if not approved */}
      {post.status !== 'approved' && (
        <div className={`px-4 py-2 text-xs font-semibold flex items-center justify-between border-b ${
          post.status === 'pending'
            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200/60'
            : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200/60'
        }`}>
          <div className="flex items-center gap-1.5">
            <Clock3 className="w-4 h-4" />
            <span>
              {post.status === 'pending' ? t.common.pending : t.common.rejected}
            </span>
            {post.rejectionReason && (
              <span className="font-normal opacity-90">— {post.rejectionReason}</span>
            )}
          </div>
          <span className="text-[11px] opacity-75">DAD Online Moderation</span>
        </div>
      )}

      {/* Post Header: Author info and context */}
      <div className="p-4 sm:p-5 pb-3">
        <div className="flex items-start justify-between gap-3">
          
          {/* Author avatar & info */}
          <div className="flex items-center gap-3">
            <img
              src={post.authorAvatar}
              alt={post.authorName}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-purple-200 dark:border-slate-700"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {post.authorName}
                </span>
                {post.authorRole === 'admin' && (
                  <span title="DAD Online Editorial Admin" className="text-purple-600 dark:text-purple-400">
                    <ShieldCheck className="w-4 h-4 inline" />
                  </span>
                )}
                {post.authorRole === 'reporter' && (
                  <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-1.5 py-0.5 rounded">
                    Reporter
                  </span>
                )}
              </div>

              {/* Zero-Pill Metadata Discipline: unboxed text with subtle typographic separators */}
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="capitalize">{post.section}</span>
                <span aria-hidden="true">·</span>
                <span>{formatTime(post.createdAt)}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-0.5">
                  <Eye className="w-3 h-3" />
                  <span className="tabular-nums">{post.views}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Follow Author Button & Action Menu */}
          <div className="flex items-center gap-1">
            {!isOwnPost && currentUser && (
              <button
                onClick={handleFollow}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  isFollowing
                    ? 'text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800'
                    : 'text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100'
                }`}
                title={isFollowing ? t.common.following : t.common.follow}
              >
                {isFollowing ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.common.following}</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{t.common.follow}</span>
                  </>
                )}
              </button>
            )}

            {/* Menu options */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="More options"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 mt-1 w-44 rounded-xl bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 shadow-lg z-30 py-1 text-xs">
                    <button
                      onClick={() => {
                        handleShare();
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-slate-800"
                    >
                      <Share2 className="w-3.5 h-3.5 text-purple-600" />
                      <span>{t.common.copyLink}</span>
                    </button>
                    <button
                      onClick={() => {
                        onOpenReport(post);
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{t.common.report}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Post Title */}
        <h2 className="mt-3 text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {post.title}
        </h2>

        {/* Post Content */}
        <div className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line line-clamp-4">
          {post.content}
        </div>

        {/* Tags (Zero-Pill: subtle text separated by spaces) */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-2 text-xs font-medium text-purple-700 dark:text-purple-400">
            {post.tags.map((tag, idx) => (
              <span key={idx}>#{tag.replace(/^#/, '')}</span>
            ))}
          </div>
        )}
      </div>

      {/* Media Section: Photos or Video */}
      {post.mediaType === 'video' && post.videoUrl ? (
        <div className="relative bg-black w-full overflow-hidden group">
          <video
            src={post.videoUrl}
            controls
            playsInline
            muted={isVideoMuted}
            poster={post.mediaUrls?.[0]}
            className="w-full max-h-[460px] object-contain mx-auto bg-black"
          />
          <button
            onClick={() => setIsVideoMuted(!isVideoMuted)}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
            title={isVideoMuted ? 'Unmute' : 'Mute'}
          >
            {isVideoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      ) : post.mediaUrls && post.mediaUrls.length > 0 ? (
        <div className="w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {!imageError ? (
            <img
              src={post.mediaUrls[0]}
              alt={post.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              onClick={() => onSelectPhoto && onSelectPhoto(post.mediaUrls[0])}
              className="w-full max-h-[460px] object-cover cursor-pointer hover:opacity-95 transition-opacity"
            />
          ) : (
            <div className="w-full h-48 bg-gradient-to-tr from-purple-900/30 to-violet-800/10 flex flex-col items-center justify-center text-purple-600 p-6 text-center">
              <span className="text-sm font-semibold">{post.title}</span>
            </div>
          )}
        </div>
      ) : null}

      {/* Post Actions Bar */}
      <div className="px-4 py-3 border-t border-purple-50 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Like Button */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 transition-colors ${
              isLiked ? 'text-rose-600 font-bold' : 'hover:text-rose-600'
            }`}
            aria-label={isLiked ? t.common.liked : t.common.like}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-600' : ''}`} />
            <span className="tabular-nums">{post.likes.length}</span>
            <span className="hidden sm:inline">{isLiked ? t.common.liked : t.common.like}</span>
          </button>

          {/* Comment Button */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            aria-label={t.common.comment}
          >
            <MessageCircle className="w-4 h-4" />
            <span className="tabular-nums">{comments.length}</span>
            <span className="hidden sm:inline">{t.common.comments}</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            aria-label={t.common.share}
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            <span className="hidden sm:inline">
              {copiedLink ? 'Copied' : t.common.share}
            </span>
          </button>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          className={`p-1.5 rounded-lg transition-colors ${
            isBookmarked ? 'text-purple-700 dark:text-purple-400' : 'hover:text-purple-700'
          }`}
          title="Save story"
          aria-label="Save story"
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-purple-700 dark:fill-purple-400' : ''}`} />
        </button>
      </div>

      {/* Expandable Comments Drawer */}
      {showComments && (
        <div className="px-4 py-3 bg-purple-50/50 dark:bg-slate-950/40 border-t border-purple-100 dark:border-slate-800 space-y-3">
          
          {/* Add comment input */}
          <form onSubmit={handleCommentSubmit} className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={`${t.common.comment}...`}
              className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="px-3.5 py-2 rounded-xl bg-purple-700 text-white font-semibold text-xs hover:bg-purple-800 disabled:opacity-50 transition-all flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Comments list */}
          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {comments.length === 0 ? (
              <p className="text-xs text-slate-400 py-2 text-center">
                Be the first to share your perspective on DAD Online.
              </p>
            ) : (
              comments.map((comm) => (
                <div key={comm.id} className="flex items-start gap-2.5 text-xs">
                  <img
                    src={comm.userAvatar}
                    alt={comm.userName}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5 border border-purple-100"
                  />
                  <div className="flex-1 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-purple-100/60 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {comm.userName}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {formatTime(comm.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                      {comm.content}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </article>
  );
};
