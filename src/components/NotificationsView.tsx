import React from 'react';
import { Bell, CheckCheck, Clock, Heart, MessageCircle, UserPlus, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';
import { User, Language, Notification } from '../types';
import { getTranslation } from '../utils/translations';
import { store } from '../services/storage';

interface NotificationsViewProps {
  currentUser: User | null;
  currentLang: Language;
  onOpenAuth: () => void;
  onNavigateToPost?: (postId: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  currentUser,
  currentLang,
  onOpenAuth,
  onNavigateToPost
}) => {
  const t = getTranslation(currentLang);

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800">
        <Bell className="w-12 h-12 text-purple-600 mx-auto mb-3" />
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Sign In to Access Notifications
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Receive live updates about post moderation, editorial reviews, likes, comments, and new followers.
        </p>
        <button
          onClick={onOpenAuth}
          className="mt-4 px-6 py-2.5 rounded-xl bg-purple-700 text-white text-xs font-semibold hover:bg-purple-800"
        >
          {t.common.loginBtn}
        </button>
      </div>
    );
  }

  const notifications = store.getNotifications(currentUser.id);
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    store.markAllNotificationsRead(currentUser.id);
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'approval':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'rejection':
        return <ShieldAlert className="w-5 h-5 text-rose-600" />;
      case 'like':
        return <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-purple-600" />;
      case 'follow':
        return <UserPlus className="w-5 h-5 text-blue-600" />;
      default:
        return <Bell className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-purple-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-600" />
            <span>{t.sections.notifications}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {unreadCount > 0 ? `${unreadCount} unread alerts` : 'All alerts up to date'}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 hover:bg-purple-100"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* List */}
      <div className="space-y-2.5">
        {notifications.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800 text-xs text-slate-400">
            No notifications yet on DAD Online.
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                store.markNotificationAsRead(n.id);
                if (n.targetPostId && onNavigateToPost) {
                  onNavigateToPost(n.targetPostId);
                }
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                !n.read
                  ? 'bg-purple-50/70 dark:bg-purple-950/30 border-purple-200/80 dark:border-purple-800/60 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-purple-100/60 dark:border-slate-800 hover:bg-slate-50/50'
              }`}
            >
              <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-xs shrink-0 mt-0.5">
                {getIcon(n.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    {n.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 shrink-0 ml-2">
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {n.message}
                </p>
              </div>

              {!n.read && (
                <div className="w-2 h-2 rounded-full bg-purple-600 shrink-0 self-center" />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
