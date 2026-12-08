import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Users, 
  AlertTriangle, 
  FolderPlus, 
  Trash2, 
  Eye, 
  Check, 
  X, 
  ArrowRight,
  Filter,
  BarChart3,
  FileText,
  UserCheck,
  UserX,
  Play
} from 'lucide-react';
import { Post, User, Category, Report, Language, PostStatus, UserRole } from '../types';
import { getTranslation } from '../utils/translations';
import { store } from '../services/storage';

interface AdminDashboardProps {
  currentUser: User;
  currentLang: Language;
  onViewPost?: (postId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  currentLang,
  onViewPost
}) => {
  const t = getTranslation(currentLang);
  const [activeTab, setActiveTab] = useState<'pending' | 'all-posts' | 'users' | 'reports' | 'categories'>('pending');
  
  // Rejection modal state
  const [rejectingPostId, setRejectingPostId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Category creation form state
  const [newCatSlug, setNewCatSlug] = useState('');
  const [newCatSection, setNewCatSection] = useState<'sports' | 'education' | 'general' | 'videos' | 'photos'>('education');
  const [newCatRw, setNewCatRw] = useState('');
  const [newCatEn, setNewCatEn] = useState('');
  const [newCatFr, setNewCatFr] = useState('');
  const [newCatSw, setNewCatSw] = useState('');
  const [categorySuccess, setCategorySuccess] = useState(false);

  // Filter for all-posts tab
  const [statusFilter, setStatusFilter] = useState<'all' | PostStatus>('all');

  const posts = store.getPosts();
  const users = store.getUsers();
  const reports = store.getReports();
  const categories = store.getCategories();
  const stats = store.getStats();

  const pendingPosts = posts.filter(p => p.status === 'pending');
  const filteredAllPosts = posts.filter(p => statusFilter === 'all' ? true : p.status === statusFilter);

  const handleApprove = (postId: string) => {
    store.approvePost(postId, currentUser.id);
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingPostId) return;
    store.rejectPost(rejectingPostId, currentUser.id, rejectionReason.trim() || 'Content does not meet editorial standards.');
    setRejectingPostId(null);
    setRejectionReason('');
  };

  const handleToggleUserSuspend = (user: User) => {
    if (user.id === currentUser.id) return;
    const updated: User = { ...user, isSuspended: !user.isSuspended };
    store.updateUser(updated);
  };

  const handleRoleChange = (user: User, newRole: UserRole) => {
    const updated: User = { ...user, role: newRole };
    store.updateUser(updated);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatSlug.trim() || !newCatEn.trim()) return;

    store.addCategory({
      slug: newCatSlug.toLowerCase().trim().replace(/\s+/g, '-'),
      section: newCatSection,
      name: {
        rw: newCatRw.trim() || newCatEn.trim(),
        en: newCatEn.trim(),
        fr: newCatFr.trim() || newCatEn.trim(),
        sw: newCatSw.trim() || newCatEn.trim()
      }
    });

    setNewCatSlug('');
    setNewCatRw('');
    setNewCatEn('');
    setNewCatFr('');
    setNewCatSw('');
    setCategorySuccess(true);
    setTimeout(() => setCategorySuccess(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 py-6">
      
      {/* Editorial Dashboard Hero Header */}
      <div className="bg-gradient-to-r from-purple-800 via-purple-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-purple-950/15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>DAD Online Editorial Control</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
              {t.admin.title}
            </h1>
            <p className="text-xs sm:text-sm text-purple-200 mt-1 max-w-xl">
              {t.admin.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 shrink-0">
            <Clock className="w-5 h-5 text-purple-300" />
            <div>
              <p className="text-[11px] text-purple-200 uppercase tracking-wider font-semibold">
                {t.admin.pendingQueue}
              </p>
              <p className="text-xl font-bold font-display tabular-nums">
                {pendingPosts.length}
              </p>
            </div>
          </div>
        </div>

        {/* Quick KPI Strip (Anti-slop clean metrics) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-purple-700/60">
          <div>
            <p className="text-xs text-purple-300">Total Publications</p>
            <p className="text-xl font-bold font-display tabular-nums mt-0.5">{stats.totalPosts}</p>
          </div>
          <div>
            <p className="text-xs text-purple-300">Live Approved</p>
            <p className="text-xl font-bold font-display tabular-nums mt-0.5 text-emerald-300">{stats.approvedPosts}</p>
          </div>
          <div>
            <p className="text-xs text-purple-300">Registered Users</p>
            <p className="text-xl font-bold font-display tabular-nums mt-0.5">{stats.totalUsers}</p>
          </div>
          <div>
            <p className="text-xs text-purple-300">User Reports</p>
            <p className="text-xl font-bold font-display tabular-nums mt-0.5 text-amber-300">{reports.filter(r => r.status === 'pending').length}</p>
          </div>
        </div>
      </div>

      {/* Segmented Control / Tabs */}
      <div className="flex items-center gap-1 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
            activeTab === 'pending'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>{t.admin.pendingQueue}</span>
          {pendingPosts.length > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
              {pendingPosts.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('all-posts')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
            activeTab === 'all-posts'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t.admin.allContent}</span>
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
            activeTab === 'users'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{t.admin.usersMgmt}</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
            activeTab === 'reports'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>{t.admin.reportedContent}</span>
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${
            activeTab === 'categories'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <FolderPlus className="w-4 h-4" />
          <span>{t.admin.categoriesMgmt}</span>
        </button>
      </div>

      {/* Tab 1: Pending Moderation Queue */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.admin.pendingQueue} ({pendingPosts.length})
            </h2>
            <p className="text-xs text-slate-500">
              {t.admin.pendingNotice}
            </p>
          </div>

          {pendingPosts.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Queue is clear!
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                All submitted community stories, videos, and photos have been reviewed.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-amber-200/80 dark:border-amber-900/40 p-5 shadow-sm space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-10 h-10 rounded-full object-cover border border-purple-200"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {post.authorName}
                        </p>
                        {/* Zero-Pill unboxed metadata */}
                        <p className="text-xs text-slate-500">
                          <span>@{post.authorUsername}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="capitalize">{post.section}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="uppercase">{post.language}</span>
                        </p>
                      </div>
                    </div>

                    {/* Moderation Action Buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleApprove(post.id)}
                        className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        <span>{t.admin.approveBtn}</span>
                      </button>
                      <button
                        onClick={() => setRejectingPostId(post.id)}
                        className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        <span>{t.admin.rejectBtn}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {post.content}
                    </p>
                  </div>

                  {/* Media preview */}
                  {post.mediaType === 'video' && post.videoUrl && (
                    <div className="rounded-xl overflow-hidden bg-black max-w-md">
                      <video src={post.videoUrl} controls className="w-full max-h-48 object-contain" />
                    </div>
                  )}

                  {post.mediaType === 'photo' && post.mediaUrls && post.mediaUrls.length > 0 && (
                    <div className="rounded-xl overflow-hidden max-w-md">
                      <img src={post.mediaUrls[0]} alt="Media" className="w-full max-h-48 object-cover" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: All Content Management */}
      {activeTab === 'all-posts' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.admin.allContent} ({filteredAllPosts.length})
            </h2>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 text-xs">
              {(['all', 'approved', 'pending', 'rejected'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    statusFilter === st
                      ? 'bg-purple-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {st === 'all' ? t.common.all : st}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredAllPosts.map((post) => (
                <div key={post.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <span className={`font-semibold ${
                        post.status === 'approved' ? 'text-emerald-600' :
                        post.status === 'pending' ? 'text-amber-600' : 'text-rose-600'
                      }`}>
                        {post.status.toUpperCase()}
                      </span>
                      <span>·</span>
                      <span className="capitalize">{post.section}</span>
                      <span>·</span>
                      <span>By {post.authorName}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {post.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {post.status !== 'approved' && (
                      <button
                        onClick={() => handleApprove(post.id)}
                        className="px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100"
                      >
                        Approve
                      </button>
                    )}
                    <button
                      onClick={() => store.deletePost(post.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                      title={t.common.delete}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Users Management */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.admin.usersMgmt} ({users.length})
          </h2>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((usr) => (
                <div key={usr.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={usr.avatar}
                      alt={usr.displayName}
                      className="w-10 h-10 rounded-full object-cover border border-purple-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {usr.displayName}
                        </span>
                        {usr.isSuspended && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold bg-rose-100 text-rose-700 rounded">
                            Suspended
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        @{usr.username} · {usr.email}
                      </p>
                    </div>
                  </div>

                  {/* Role and status actions */}
                  <div className="flex items-center gap-3">
                    <select
                      value={usr.role}
                      onChange={(e) => handleRoleChange(usr, e.target.value as UserRole)}
                      disabled={usr.id === currentUser.id}
                      className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white capitalize"
                    >
                      <option value="user">User</option>
                      <option value="reporter">Reporter</option>
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                    </select>

                    {usr.id !== currentUser.id && (
                      <button
                        onClick={() => handleToggleUserSuspend(usr)}
                        className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                          usr.isSuspended
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                        }`}
                      >
                        {usr.isSuspended ? t.admin.activateUser : t.admin.suspendUser}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Reported Content */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.admin.reportedContent} ({reports.length})
          </h2>

          {reports.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 text-xs text-slate-500">
              No pending reports in moderation.
            </div>
          ) : (
            <div className="space-y-3">
              {reports.map((rep) => (
                <div key={rep.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-rose-600 font-bold uppercase">
                      Report: {rep.status}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {rep.postTitle}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Reported by {rep.reporterName} · Reason: "{rep.reason}"
                    </p>
                  </div>

                  {rep.status === 'pending' && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => store.resolveReport(rep.id, 'dismiss')}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                      >
                        {t.admin.dismissReport}
                      </button>
                      <button
                        onClick={() => store.resolveReport(rep.id, 'delete')}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700"
                      >
                        {t.admin.deleteViolatingPost}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Categories Management */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Add Category Form */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {t.admin.addCategory}
            </h3>

            {categorySuccess && (
              <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold">
                Category added successfully!
              </div>
            )}

            <form onSubmit={handleAddCategory} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Section
                </label>
                <select
                  value={newCatSection}
                  onChange={(e) => setNewCatSection(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option value="sports">{t.sections.sports}</option>
                  <option value="education">{t.sections.education}</option>
                  <option value="general">{t.sections.general}</option>
                  <option value="videos">{t.sections.videos}</option>
                  <option value="photos">{t.sections.photos}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category Slug (e.g. robotics, athletics)
                </label>
                <input
                  type="text"
                  value={newCatSlug}
                  onChange={(e) => setNewCatSlug(e.target.value)}
                  required
                  placeholder="robotics"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Name (English)
                  </label>
                  <input
                    type="text"
                    value={newCatEn}
                    onChange={(e) => setNewCatEn(e.target.value)}
                    required
                    placeholder="Robotics"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Name (Kinyarwanda)
                  </label>
                  <input
                    type="text"
                    value={newCatRw}
                    onChange={(e) => setNewCatRw(e.target.value)}
                    placeholder="Ikoranabuhanga rya Roboti"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Name (Français)
                  </label>
                  <input
                    type="text"
                    value={newCatFr}
                    onChange={(e) => setNewCatFr(e.target.value)}
                    placeholder="Robotique"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Name (Kiswahili)
                  </label>
                  <input
                    type="text"
                    value={newCatSw}
                    onChange={(e) => setNewCatSw(e.target.value)}
                    placeholder="Roboti"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl"
              >
                {t.admin.addCategory}
              </button>
            </form>
          </div>

          {/* Existing Categories List */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Existing Categories ({categories.length})
            </h3>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1 text-xs">
              {categories.map((cat) => (
                <div key={cat.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {cat.name[currentLang] || cat.name.en}
                    </p>
                    <p className="text-[11px] text-slate-500 capitalize">
                      Section: {cat.section} · Slug: {cat.slug}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectingPostId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl p-6 border border-purple-100 dark:border-slate-800 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.admin.rejectBtn}
            </h3>
            <p className="text-xs text-slate-500">
              {t.admin.rejectionReason}
            </p>
            <form onSubmit={handleRejectSubmit} className="space-y-3">
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder={t.admin.reasonPlaceholder}
                rows={3}
                required
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRejectingPostId(null)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600 rounded-lg"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 text-white"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
