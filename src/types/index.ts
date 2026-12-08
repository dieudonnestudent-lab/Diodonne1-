export type Language = 'rw' | 'en' | 'fr' | 'sw';

export type UserRole = 'admin' | 'moderator' | 'reporter' | 'user';

export interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatar: string;
  role: UserRole;
  bio: string;
  location?: string;
  institution?: string;
  followers: string[]; // user IDs
  following: string[]; // user IDs
  createdAt: string;
  isSuspended?: boolean;
}

export type SectionType = 
  | 'home'
  | 'sports'
  | 'education'
  | 'general'
  | 'videos'
  | 'photos'
  | 'search'
  | 'notifications'
  | 'profile'
  | 'admin';

export type MediaType = 'text' | 'photo' | 'video';

export type PostStatus = 'pending' | 'approved' | 'rejected';

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  authorRole: UserRole;
  section: 'sports' | 'education' | 'general' | 'videos' | 'photos';
  categoryId: string;
  categoryName?: string;
  mediaType: MediaType;
  mediaUrls: string[];
  videoUrl?: string;
  videoDuration?: string;
  language: Language;
  status: PostStatus;
  rejectionReason?: string;
  moderatedBy?: string;
  moderatedAt?: string;
  likes: string[]; // user IDs
  bookmarks: string[]; // user IDs
  commentsCount: number;
  views: number;
  tags: string[];
  createdAt: string;
  isFeatured?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userRole?: UserRole;
  content: string;
  createdAt: string;
  likes: string[]; // user IDs
}

export interface Category {
  id: string;
  slug: string;
  section: 'sports' | 'education' | 'general' | 'videos' | 'photos';
  name: Record<Language, string>;
  description?: Record<Language, string>;
  icon?: string;
  count?: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'approval' | 'rejection' | 'like' | 'comment' | 'follow' | 'system';
  read: boolean;
  createdAt: string;
  targetPostId?: string;
  actorName?: string;
  actorAvatar?: string;
}

export interface Report {
  id: string;
  postId: string;
  postTitle: string;
  reporterId: string;
  reporterName: string;
  reason: string;
  status: 'pending' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface PlatformStats {
  totalPosts: number;
  pendingPosts: number;
  approvedPosts: number;
  rejectedPosts: number;
  totalUsers: number;
  totalLikes: number;
  totalComments: number;
}
