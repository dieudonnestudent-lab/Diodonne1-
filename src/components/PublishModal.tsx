import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  Video, 
  FileText, 
  Check, 
  AlertCircle, 
  Clock, 
  Sparkles,
  Link,
  Film
} from 'lucide-react';
import { User, Language, MediaType, Category } from '../types';
import { getTranslation, languageNames } from '../utils/translations';
import { store } from '../services/storage';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  currentLang: Language;
  onOpenAuth: () => void;
}

export const PublishModal: React.FC<PublishModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  currentLang,
  onOpenAuth
}) => {
  const t = getTranslation(currentLang);
  const categories = store.getCategories();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mediaType, setMediaType] = useState<MediaType>('photo');
  const [section, setSection] = useState<'sports' | 'education' | 'general' | 'videos' | 'photos'>('general');
  const [categoryId, setCategoryId] = useState<string>('cat-gen-1');
  const [postLang, setPostLang] = useState<Language>(currentLang);
  const [tagsInput, setTagsInput] = useState('');
  
  // Media states
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [mediaInputUrl, setMediaInputUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Curated ready-to-use sample media for quick testing
  const samplePhotos = [
    { label: 'News Broadcast', url: '/src/assets/images/hero_dad_broadcast_1796736056752.jpg' },
    { label: 'Football Match', url: '/src/assets/images/sports_stadium_action_1796736057104.jpg' },
    { label: 'STEM Scholars', url: '/src/assets/images/education_stem_students_1796736056498.jpg' },
    { label: 'Kigali City', url: '/src/assets/images/kigali_modern_cityscape_1796736056528.jpg' }
  ];

  const sampleVideos = [
    { label: 'Championship Highlights', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
    { label: 'Tech Lecture Walkthrough', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
    { label: 'Innovation Documentary', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      setError('File size exceeds 20MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setMediaUrls([result]);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      setError('Video file size exceeds 50MB limit.');
      return;
    }

    // Use Object URL for smooth native in-browser playback of local video
    const objectUrl = URL.createObjectURL(file);
    setVideoUrl(objectUrl);
    setError(null);
  };

  const handleAddMediaUrl = () => {
    if (!mediaInputUrl.trim()) return;
    if (mediaType === 'video') {
      setVideoUrl(mediaInputUrl.trim());
    } else {
      setMediaUrls([mediaInputUrl.trim()]);
    }
    setMediaInputUrl('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    if (!title.trim()) {
      setError('Please provide a publication headline.');
      return;
    }

    if (!content.trim()) {
      setError('Please write the publication body.');
      return;
    }

    if (mediaType === 'photo' && mediaUrls.length === 0) {
      setError('Please upload a photo or choose a sample asset.');
      return;
    }

    if (mediaType === 'video' && !videoUrl.trim()) {
      setError('Please upload a video or select a video sample.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    try {
      store.createPost({
        title,
        content,
        section,
        categoryId,
        mediaType,
        mediaUrls: mediaType === 'photo' ? mediaUrls : (mediaUrls.length > 0 ? mediaUrls : ['/src/assets/images/hero_dad_broadcast_1796736056752.jpg']),
        videoUrl: mediaType === 'video' ? videoUrl : undefined,
        language: postLang,
        tags: tags.length > 0 ? tags : ['DAD Online', section]
      }, currentUser);

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        // Reset form
        setTitle('');
        setContent('');
        setMediaUrls([]);
        setVideoUrl('');
        setTagsInput('');
      }, 1800);
    } catch (err: any) {
      setError(err?.message || 'Failed to create publication.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-purple-100 dark:border-slate-800 shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 text-white flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold font-display tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-300" />
              <span>{t.publish.title}</span>
            </h2>
            <p className="text-xs text-purple-200 mt-0.5">
              DAD Online Editorial Publishing Suite
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-purple-200 hover:text-white hover:bg-white/10 transition-colors"
            aria-label={t.common.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Guest prompt if not signed in */}
        {!currentUser && (
          <div className="p-6 text-center">
            <AlertCircle className="w-12 h-12 text-purple-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Authentication Required
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Please sign in or create an account on DAD Online to submit articles, photos, and videos.
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-purple-700 text-white text-xs font-semibold hover:bg-purple-800 shadow-md transition-all"
            >
              {t.common.loginBtn}
            </button>
          </div>
        )}

        {currentUser && (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            
            {/* Mandatory Moderation Notice */}
            <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/70 dark:border-purple-800/50 flex items-start gap-3">
              <Clock className="w-5 h-5 text-purple-700 dark:text-purple-400 shrink-0 mt-0.5" />
              <div className="text-xs text-purple-900 dark:text-purple-200">
                <span className="font-bold">Editorial Review Guarantee: </span>
                <span>{t.publish.subtitle}</span>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{t.publish.successMsg}</span>
              </div>
            )}

            {/* Media Type Selector (Interactive Filter Tabs) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.publish.contentType}
              </label>
              <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setMediaType('photo');
                    if (section === 'videos') setSection('general');
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-colors ${
                    mediaType === 'photo'
                      ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>{t.common.photos}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMediaType('video');
                    setSection('videos');
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-colors ${
                    mediaType === 'video'
                      ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>{t.common.videos}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMediaType('text')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-colors ${
                    mediaType === 'text'
                      ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.common.text}</span>
                </button>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {t.publish.postTitle}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.publish.postTitlePlaceholder}
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-200/80 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Section & Category Split */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t.publish.selectSection}
                </label>
                <select
                  value={section}
                  onChange={(e) => setSection(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-200/80 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="general">{t.sections.general}</option>
                  <option value="sports">{t.sections.sports}</option>
                  <option value="education">{t.sections.education}</option>
                  <option value="videos">{t.sections.videos}</option>
                  <option value="photos">{t.sections.photos}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t.publish.selectCategory}
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-200/80 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name[currentLang] || cat.name.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t.publish.selectLanguage}
                </label>
                <select
                  value={postLang}
                  onChange={(e) => setPostLang(e.target.value as Language)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-200/80 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {(Object.keys(languageNames) as Language[]).map((code) => (
                    <option key={code} value={code}>
                      {languageNames[code].native} ({code.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Media Upload Area (Photo or Video) */}
            {mediaType !== 'text' && (
              <div className="p-4 rounded-2xl border border-dashed border-purple-200 dark:border-slate-700 bg-purple-50/30 dark:bg-slate-800/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    {mediaType === 'video' ? <Film className="w-4 h-4 text-purple-600" /> : <ImageIcon className="w-4 h-4 text-purple-600" />}
                    <span>{t.publish.mediaSection}</span>
                  </span>
                </div>

                {/* Upload Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {mediaType === 'photo' && (
                    <>
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-slate-700 text-purple-700 dark:text-purple-300 hover:bg-purple-50 transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{t.publish.uploadPhoto}</span>
                      </button>
                    </>
                  )}

                  {mediaType === 'video' && (
                    <>
                      <input
                        type="file"
                        ref={videoInputRef}
                        accept="video/mp4,video/webm"
                        onChange={handleVideoUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => videoInputRef.current?.click()}
                        className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-slate-700 text-purple-700 dark:text-purple-300 hover:bg-purple-50 transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{t.publish.uploadVideo}</span>
                      </button>
                    </>
                  )}

                  {/* URL Input */}
                  <div className="flex items-center gap-1 flex-1 min-w-[200px]">
                    <input
                      type="url"
                      value={mediaInputUrl}
                      onChange={(e) => setMediaInputUrl(e.target.value)}
                      placeholder={t.publish.enterUrl}
                      className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddMediaUrl}
                      disabled={!mediaInputUrl.trim()}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-xl bg-purple-100 text-purple-700 hover:bg-purple-200 disabled:opacity-40"
                    >
                      <Link className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Pre-tested verified sample chooser */}
                <div>
                  <p className="text-[11px] text-slate-500 mb-1.5">
                    {t.publish.chooseSample}:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {mediaType === 'photo' && samplePhotos.map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setMediaUrls([s.url])}
                        className="px-2.5 py-1 text-[11px] rounded-lg bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-purple-400 transition-colors"
                      >
                        {s.label}
                      </button>
                    ))}
                    {mediaType === 'video' && sampleVideos.map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setVideoUrl(s.url)}
                        className="px-2.5 py-1 text-[11px] rounded-lg bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-purple-400 transition-colors"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Media Preview Box */}
                {mediaType === 'photo' && mediaUrls.length > 0 && (
                  <div className="relative rounded-xl overflow-hidden border border-purple-200 max-h-48">
                    <img
                      src={mediaUrls[0]}
                      alt="Preview"
                      className="w-full h-44 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setMediaUrls([])}
                      className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {mediaType === 'video' && videoUrl && (
                  <div className="relative rounded-xl overflow-hidden border border-purple-200 bg-black">
                    <video
                      src={videoUrl}
                      controls
                      playsInline
                      className="w-full max-h-48 object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setVideoUrl('')}
                      className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Story Content */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {t.publish.textContent}
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t.publish.textContentPlaceholder}
                rows={5}
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-200/80 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {t.publish.tagsLabel}
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder={t.publish.tagsPlaceholder}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-200/80 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-semibold shadow-md shadow-purple-700/20 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-1.5"
              >
                <Upload className="w-4 h-4" />
                <span>{t.publish.submitReview}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
