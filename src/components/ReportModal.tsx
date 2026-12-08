import React, { useState } from 'react';
import { X, AlertTriangle, Check } from 'lucide-react';
import { Post, User, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { store } from '../services/storage';

interface ReportModalProps {
  post: Post | null;
  currentUser: User | null;
  currentLang: Language;
  onClose: () => void;
  onOpenAuth: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  post,
  currentUser,
  currentLang,
  onClose,
  onOpenAuth
}) => {
  const t = getTranslation(currentLang);
  const [reason, setReason] = useState('');
  const [customDetail, setCustomDetail] = useState('');
  const [success, setSuccess] = useState(false);

  if (!post) return null;

  const defaultReasons = [
    'Inaccurate or misleading information',
    'Inappropriate or offensive media content',
    'Copyright or intellectual property infringement',
    'Harassment, hate speech, or defamatory remarks',
    'Commercial spam or unrelated promotion'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    const finalReason = reason === 'Other' 
      ? (customDetail.trim() || 'Unspecified community guideline violation') 
      : reason;

    if (!finalReason) return;

    store.createReport(post.id, currentUser, finalReason);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-purple-100 dark:border-slate-800 space-y-4 animate-in fade-in zoom-in-95 duration-150">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-600 font-bold text-base">
            <AlertTriangle className="w-5 h-5" />
            <span>{t.common.reportPost}</span>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Publication: <span className="font-semibold text-slate-800 dark:text-slate-200">"{post.title}"</span>
        </p>

        {success ? (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
            <Check className="w-5 h-5 text-emerald-600" />
            <span>Report submitted to DAD Online editorial moderation. Thank you for keeping our platform truthful and safe.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div className="space-y-2">
              {defaultReasons.map((r, i) => (
                <label key={i} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 cursor-pointer hover:bg-purple-50 transition-colors">
                  <input
                    type="radio"
                    name="reason"
                    checked={reason === r}
                    onChange={() => setReason(r)}
                    className="accent-purple-700"
                  />
                  <span className="text-slate-700 dark:text-slate-300">{r}</span>
                </label>
              ))}
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Additional context (optional):
              </label>
              <textarea
                value={customDetail}
                onChange={(e) => setCustomDetail(e.target.value)}
                placeholder="Provide specific paragraph or timestamp details..."
                rows={2}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 font-semibold text-slate-600"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                disabled={!reason}
                className="px-4 py-1.5 font-semibold rounded-xl bg-rose-600 text-white hover:bg-rose-700 disabled:opacity-40"
              >
                Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
