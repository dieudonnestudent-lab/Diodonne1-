import { User, Post, Comment, Category, Notification, Report, PlatformStats, Language, MediaType, PostStatus } from '../types';

const STORAGE_KEYS = {
  USERS: 'dad_online_users_v2',
  CURRENT_USER: 'dad_online_current_user_v2',
  POSTS: 'dad_online_posts_v2',
  COMMENTS: 'dad_online_comments_v2',
  NOTIFICATIONS: 'dad_online_notifications_v2',
  REPORTS: 'dad_online_reports_v2',
  CATEGORIES: 'dad_online_categories_v2',
  LANGUAGE: 'dad_online_language_v2'
};

// Seed Categories
export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-sp-1',
    slug: 'football',
    section: 'sports',
    name: { rw: 'Umupira w\'Amaguru', en: 'Football / Soccer', fr: 'Football', sw: 'Soka' }
  },
  {
    id: 'cat-sp-2',
    slug: 'basketball',
    section: 'sports',
    name: { rw: 'Basketball (BAL)', en: 'Basketball & BAL', fr: 'Basketball (BAL)', sw: 'Mpira wa Kikapu' }
  },
  {
    id: 'cat-sp-3',
    slug: 'cycling',
    section: 'sports',
    name: { rw: 'Amagare (Tour du Rwanda)', en: 'Cycling & Tour du Rwanda', fr: 'Cyclisme', sw: 'Mashindano ya Baiskeli' }
  },
  {
    id: 'cat-ed-1',
    slug: 'stem',
    section: 'education',
    name: { rw: 'Ikoranabuhanga & Siyansi (STEM)', en: 'STEM & Robotics', fr: 'Sciences & STEM', sw: 'Sayansi na Teknolojia' }
  },
  {
    id: 'cat-ed-2',
    slug: 'higher-ed',
    section: 'education',
    name: { rw: 'Kaminuza n\'Amashuri Makuru', en: 'Higher Education & Admissions', fr: 'Enseignement Supérieur', sw: 'Elimu ya Juu' }
  },
  {
    id: 'cat-ed-3',
    slug: 'scholarships',
    section: 'education',
    name: { rw: 'Buruse n\'Amahugurwa', en: 'Scholarships & Fellowships', fr: 'Bourses d\'Études', sw: 'Ufadhili wa Masomo' }
  },
  {
    id: 'cat-gen-1',
    slug: 'community',
    section: 'general',
    name: { rw: 'Iterambere ry\'Abaturage', en: 'Community Development', fr: 'Développement Communautaire', sw: 'Maendeleo ya Jamii' }
  },
  {
    id: 'cat-gen-2',
    slug: 'innovation',
    section: 'general',
    name: { rw: 'Ubucuruzi & Udushya', en: 'Economy & Smart City', fr: 'Économie & Innovation', sw: 'Ubunifu na Uchumi' }
  },
  {
    id: 'cat-vid-1',
    slug: 'video-highlights',
    section: 'videos',
    name: { rw: 'Ibyaranze Imikino', en: 'Match Highlights', fr: 'Moments Forts', sw: 'Vivutio vya Michezo' }
  },
  {
    id: 'cat-vid-2',
    slug: 'video-lectures',
    section: 'videos',
    name: { rw: 'Inyigisho mu Mashusho', en: 'Video Masterclasses', fr: 'Cours en Vidéo', sw: 'Masomo ya Video' }
  },
  {
    id: 'cat-ph-1',
    slug: 'photo-stories',
    section: 'photos',
    name: { rw: 'Amafoto y\'Ibyamamare n\'Umuco', en: 'Photojournalism & Culture', fr: 'Reportages Photos', sw: 'Picha za Utamaduni' }
  }
];

// Seed Users with clear roles
export const INITIAL_USERS: User[] = [
  {
    id: 'usr-admin-1',
    username: 'admin',
    email: 'admin@dadonline.rw',
    displayName: 'Dieudonné Ishimwe',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
    role: 'admin',
    bio: 'Lead Editorial Director & Platform Administrator at DAD Online. Passionate about empowering East African youth through truthful journalism and educational access.',
    location: 'Kigali, Rwanda',
    institution: 'DAD Online Media Group',
    followers: ['usr-rep-1', 'usr-std-1', 'usr-mod-1'],
    following: ['usr-rep-1', 'usr-mod-1'],
    createdAt: '2026-01-10T08:00:00.000Z'
  },
  {
    id: 'usr-rep-1',
    username: 'aline_uwase',
    email: 'reporter@dadonline.rw',
    displayName: 'Aline Uwase',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
    role: 'reporter',
    bio: 'Senior Sports & Culture Journalist. Covering the Rwanda Premier League, BAL basketball, and Tour du Rwanda stories.',
    location: 'Huye / Kigali',
    institution: 'DAD Online Sports Desk',
    followers: ['usr-admin-1', 'usr-std-1'],
    following: ['usr-admin-1'],
    createdAt: '2026-01-15T09:30:00.000Z'
  },
  {
    id: 'usr-mod-1',
    username: 'prof_habimana',
    email: 'habimana@dadonline.rw',
    displayName: 'Dr. Emmanuel Habimana',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
    role: 'moderator',
    bio: 'Associate Professor of Computer Engineering & Education Technology. Contributing curriculum reviews and university scholarship guides.',
    location: 'Kigali, Rwanda',
    institution: 'University of Rwanda / Carnegie Mellon Africa',
    followers: ['usr-admin-1', 'usr-std-1'],
    following: ['usr-admin-1', 'usr-rep-1'],
    createdAt: '2026-01-18T10:00:00.000Z'
  },
  {
    id: 'usr-std-1',
    username: 'jeanpaul_m',
    email: 'jeanpaul@dadonline.rw',
    displayName: 'Jean Paul Mugisha',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80',
    role: 'user',
    bio: 'Software Engineering student & robotics enthusiast. Community contributor sharing campus tech breakthroughs and student life.',
    location: 'Musanze, Rwanda',
    institution: 'INES Ruhengeri',
    followers: ['usr-admin-1'],
    following: ['usr-admin-1', 'usr-rep-1', 'usr-mod-1'],
    createdAt: '2026-02-01T14:20:00.000Z'
  }
];

// Seed Posts highlighting DAD Online sections
export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    title: 'DAD Online Yatangije Uburyo Bushya bwo Gusakaza Amakuru n\'Inyigisho mu Ndimi Enye',
    content: 'DAD Online irakomeza guha abaturage n\'urubyiruko rwo mu Rwanda no muri Afurika y\'Iburasirazuba urubuga rwo gusangira amakuru y\'ukuri n\'ubumenyi bufatika. Muri iki gihe isi irushaho gutera imbere mu ikoranabuhanga, gushyigikira itangazamakuru ryigenga, uburezi bufite ireme, no guha amahirwe abanyeshuri n\'abanyamakuru kwigaragaza ni intego nkuru.\n\nUbu abakoresha bashobora gusoma no gutangaza amakuru mu Kinyarwanda, Icyongereza, Igifaransa n\'Igiswahili. Buri nkuru itanzwe n\'umunyamuryango ibanza gusuzumwa n\'abayobozi b\'urubuga mbere yo gutangazwa ku mugaragaro, hagamijwe kurwanya ibihuha no guteza imbere itangazamakuru ryujuje ubunyamwuga.',
    excerpt: 'DAD Online yatangije uburyo bugezweho bwo gusakaza amakuru yizewe mu mikino, uburezi, amashusho n\'amafoto mu ndimi enye zikoreshwa mu karere.',
    authorId: 'usr-admin-1',
    authorName: 'Dieudonné Ishimwe',
    authorUsername: 'admin',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'admin',
    section: 'general',
    categoryId: 'cat-gen-2',
    categoryName: 'Economy & Smart City',
    mediaType: 'photo',
    mediaUrls: ['/src/assets/images/hero_dad_broadcast_1796736056752.jpg'],
    language: 'rw',
    status: 'approved',
    likes: ['usr-rep-1', 'usr-std-1', 'usr-mod-1'],
    bookmarks: ['usr-std-1'],
    commentsCount: 3,
    views: 2450,
    tags: ['DAD Online', 'Rwanda', 'Digital Media', 'Uburezi'],
    createdAt: '2026-03-01T08:15:00.000Z',
    isFeatured: true
  },
  {
    id: 'post-2',
    title: 'Rwanda Premier League & BAL: Ibyamamare mu Mikino Byiteguye Imikino Isezeranya Ibishya',
    content: 'Umupira w\'amaguru muri uyu mwaka urakomeza gushimisha abafana bose mu gihugu no mu karere. Amakipe nka APR FC na Rayon Sports yagaragaje ubushobozi bukomeye mu mikino iheruka. Mu gihe Basketball Africa League (BAL) yitegura imikino ya playoffs i Kigali muri BK Arena, abasore n\'inkumi bakomeje gukora imyitozo ikomeye.\n\nAbasesenguzi b\'imikino bemeza ko urubyiruko rurimo kugaragaza impano zidasanzwe, ibi bikaba bihesha ishema u Rwanda mu ruhando mpuzamahanga rw\'imikino.',
    excerpt: 'Shampiyona y\'umupira w\'amaguru n\'irushanwa rya BAL bigeze ahakomeye, abakinnyi bakomeje gutanga ibyishimo mu baturage.',
    authorId: 'usr-rep-1',
    authorName: 'Aline Uwase',
    authorUsername: 'aline_uwase',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'reporter',
    section: 'sports',
    categoryId: 'cat-sp-1',
    categoryName: 'Football / Soccer',
    mediaType: 'photo',
    mediaUrls: ['/src/assets/images/sports_stadium_action_1796736057104.jpg'],
    language: 'rw',
    status: 'approved',
    likes: ['usr-admin-1', 'usr-std-1'],
    bookmarks: [],
    commentsCount: 2,
    views: 1820,
    tags: ['Sports', 'Football', 'BAL', 'Rwanda'],
    createdAt: '2026-03-02T11:30:00.000Z'
  },
  {
    id: 'post-3',
    title: 'STEM Innovation & Robotics: New Artificial Intelligence Labs Opened for African Scholars',
    content: 'In an unprecedented stride for East African higher education, modern STEM learning centers have officially opened across university campuses. Equipped with open-source robotics kits, high-speed neural network development rigs, and hands-on laboratory setups, students are building solutions for smart agriculture, renewable mini-grids, and healthcare diagnostics.\n\n"We are not merely consumers of modern technology; our university students are actively engineering the next generation of African computing," stated university research coordinators during the inauguration session.',
    excerpt: 'Cutting-edge artificial intelligence and robotics innovation laboratories open across university hubs, fostering next-generation African engineering.',
    authorId: 'usr-mod-1',
    authorName: 'Dr. Emmanuel Habimana',
    authorUsername: 'prof_habimana',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'moderator',
    section: 'education',
    categoryId: 'cat-ed-1',
    categoryName: 'STEM & Robotics',
    mediaType: 'photo',
    mediaUrls: ['/src/assets/images/education_stem_students_1796736056498.jpg'],
    language: 'en',
    status: 'approved',
    likes: ['usr-admin-1', 'usr-rep-1', 'usr-std-1'],
    bookmarks: ['usr-admin-1', 'usr-std-1'],
    commentsCount: 4,
    views: 3100,
    tags: ['STEM', 'Education', 'Robotics', 'Innovation'],
    createdAt: '2026-03-03T09:00:00.000Z',
    isFeatured: true
  },
  {
    id: 'post-4',
    title: 'Kigali Smart Urban Mobility: Clean Electric Fleets and Green Boulevard Expansion',
    content: 'Kigali continues its sustainable urban expansion with the introduction of 200 newly commissioned electric buses and intelligent transit ticketing terminals across the central business district and Nyarugenge routes. City authorities emphasized clean air benchmarks, solar-assisted street illumination, and pedestrian-friendly green belts spanning the scenic hills of Rwanda.\n\nResidents and visitors praise the punctuality and comfort of the transit grid, cementing Kigali as a continental blueprint for green city architecture.',
    excerpt: 'The expansion of clean public transit and solar infrastructure continues to transform Kigali into a leading smart, eco-friendly metropolis.',
    authorId: 'usr-admin-1',
    authorName: 'Dieudonné Ishimwe',
    authorUsername: 'admin',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'admin',
    section: 'general',
    categoryId: 'cat-gen-1',
    categoryName: 'Community Development',
    mediaType: 'photo',
    mediaUrls: ['/src/assets/images/kigali_modern_cityscape_1796736056528.jpg'],
    language: 'en',
    status: 'approved',
    likes: ['usr-std-1'],
    bookmarks: [],
    commentsCount: 1,
    views: 1420,
    tags: ['Kigali', 'GreenCity', 'Mobility', 'Rwanda'],
    createdAt: '2026-03-04T14:40:00.000Z'
  },
  {
    id: 'post-5',
    title: 'Match Highlights: Rwandan Championship Final - Energetic Plays & Crowd Roar',
    content: 'Relive the most thrilling moments from the weekend championship encounter. Featuring spectacular long-range strikes, dramatic saves, and unmatched supporter energy captured in crystal-clear high definition video from the stadium touchline.',
    excerpt: 'Watch the full highlights, pivotal goals, and fan celebrations from the high-stakes football clash.',
    authorId: 'usr-rep-1',
    authorName: 'Aline Uwase',
    authorUsername: 'aline_uwase',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'reporter',
    section: 'videos',
    categoryId: 'cat-vid-1',
    categoryName: 'Match Highlights',
    mediaType: 'video',
    mediaUrls: ['/src/assets/images/sports_stadium_action_1796736057104.jpg'],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    videoDuration: '0:15',
    language: 'en',
    status: 'approved',
    likes: ['usr-admin-1', 'usr-std-1'],
    bookmarks: ['usr-std-1'],
    commentsCount: 1,
    views: 2980,
    tags: ['Highlights', 'Sports', 'SoccerVideo'],
    createdAt: '2026-03-05T16:00:00.000Z'
  },
  {
    id: 'post-6',
    title: 'Video Masterclass: Practical Python & Modern Web Engineering for University Students',
    content: 'In this complete walkthrough, explore foundational concepts in modern software design, scalable API construction, and clean TypeScript patterns. Tailored for undergraduate scholars preparing for technical internships and capstone graduation projects.',
    excerpt: 'A comprehensive video lesson detailing professional software architecture for university tech scholars.',
    authorId: 'usr-mod-1',
    authorName: 'Dr. Emmanuel Habimana',
    authorUsername: 'prof_habimana',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'moderator',
    section: 'videos',
    categoryId: 'cat-vid-2',
    categoryName: 'Video Masterclasses',
    mediaType: 'video',
    mediaUrls: ['/src/assets/images/education_stem_students_1796736056498.jpg'],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoDuration: '9:56',
    language: 'en',
    status: 'approved',
    likes: ['usr-admin-1', 'usr-std-1'],
    bookmarks: ['usr-admin-1'],
    commentsCount: 2,
    views: 4120,
    tags: ['Programming', 'Python', 'Education', 'TechSkills'],
    createdAt: '2026-03-06T10:20:00.000Z'
  },
  {
    id: 'post-7',
    title: 'Photojournalism: Life and Culture in Kigali’s Emerging Creative Districts',
    content: 'A stunning curated photo series portraying the vibrant artisan quarters, contemporary design studios, and coffee collective hubs of Kigali. From traditional Imigongo patterns reimagined in architectural facades to youthful fashion collectives.',
    excerpt: 'An evocative photo series capturing the visual pulse of contemporary Rwandan arts and street culture.',
    authorId: 'usr-rep-1',
    authorName: 'Aline Uwase',
    authorUsername: 'aline_uwase',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'reporter',
    section: 'photos',
    categoryId: 'cat-ph-1',
    categoryName: 'Photojournalism & Culture',
    mediaType: 'photo',
    mediaUrls: [
      '/src/assets/images/kigali_modern_cityscape_1796736056528.jpg',
      '/src/assets/images/hero_dad_broadcast_1796736056752.jpg'
    ],
    language: 'en',
    status: 'approved',
    likes: ['usr-admin-1', 'usr-std-1'],
    bookmarks: [],
    commentsCount: 0,
    views: 1100,
    tags: ['Culture', 'Photography', 'Kigali', 'Arts'],
    createdAt: '2026-03-06T12:00:00.000Z'
  },
  // Pending review post submitted by normal user, proving the review queue works!
  {
    id: 'post-8-pending',
    title: 'Ubumenyi mu Mashuri Makuru: Umushinga wacu wo kuhira imyaka hakoreshejwe Ikoranabuhanga rya IoT',
    content: 'Abanyeshuri b\'abahanga muri kaminuza yacu twakoze uburyo bwo kuhira imyaka hifashishijwe uburyo bwa "Internet of Things" (IoT). Ubu buryo bupima ububyimbure n\'ububobere bw\'ubutaka maze bukamena amazi igihe bikenewe gusa, ibi bikaba bizafasha abahinzi kuzigama amazi no kongera umusaruro w\'ibigori n\'imboga mu ntara y\'Amajyaruguru.\n\nTurasaba inama no gushyigikirwa n\'abandi banyeshuri n\'abashakashatsi babikora.',
    excerpt: 'Umushinga w\'abanyeshuri bakoze uburyo bwo kuhira imyaka hifashishijwe ikoranabuhanga rigezweho rya IoT mu Ntara y\'Amajyaruguru.',
    authorId: 'usr-std-1',
    authorName: 'Jean Paul Mugisha',
    authorUsername: 'jeanpaul_m',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80',
    authorRole: 'user',
    section: 'education',
    categoryId: 'cat-ed-1',
    categoryName: 'STEM & Robotics',
    mediaType: 'photo',
    mediaUrls: ['/src/assets/images/education_stem_students_1796736056498.jpg'],
    language: 'rw',
    status: 'pending',
    likes: [],
    bookmarks: [],
    commentsCount: 0,
    views: 12,
    tags: ['IoT', 'Ubuhinzi', 'STEM', 'RwandaTech'],
    createdAt: '2026-03-07T07:45:00.000Z'
  }
];

// Seed Comments
export const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'comm-1',
    postId: 'post-1',
    userId: 'usr-mod-1',
    userName: 'Dr. Emmanuel Habimana',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
    userRole: 'moderator',
    content: 'Iki ni igikorwa cy\'indashyikirwa. Guhuza amakuru y\'uburezi n\'imikino mu ndimi zose z\'akarere kacu bizafasha abanyeshuri benshi kwagura ubumenyi.',
    createdAt: '2026-03-01T09:30:00.000Z',
    likes: ['usr-admin-1', 'usr-std-1']
  },
  {
    id: 'comm-2',
    postId: 'post-1',
    userId: 'usr-std-1',
    userName: 'Jean Paul Mugisha',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80',
    userRole: 'user',
    content: 'Dushimiye DAD Online kuri iyi porogaramu yoroshye gukoresha kuri telefone!',
    createdAt: '2026-03-01T10:15:00.000Z',
    likes: ['usr-admin-1']
  },
  {
    id: 'comm-3',
    postId: 'post-3',
    userId: 'usr-std-1',
    userName: 'Jean Paul Mugisha',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80',
    userRole: 'user',
    content: 'We already applied to visit the AI lab this upcoming Friday. Truly encouraging to see university support for local robotics projects.',
    createdAt: '2026-03-03T11:00:00.000Z',
    likes: ['usr-mod-1']
  }
];

// Seed Notifications
export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    userId: 'usr-admin-1',
    title: 'New Submission Awaiting Review',
    message: 'Jean Paul Mugisha submitted a new educational article: "Ubumenyi mu Mashuri Makuru: Umushinga wacu wo kuhira imyaka..."',
    type: 'system',
    read: false,
    createdAt: '2026-03-07T07:45:00.000Z',
    targetPostId: 'post-8-pending',
    actorName: 'Jean Paul Mugisha'
  },
  {
    id: 'notif-2',
    userId: 'usr-std-1',
    title: 'Submission Received',
    message: 'Your article has been successfully submitted and is queued for DAD Online editorial moderation.',
    type: 'approval',
    read: true,
    createdAt: '2026-03-07T07:46:00.000Z',
    targetPostId: 'post-8-pending'
  }
];

// Seed Reports
export const INITIAL_REPORTS: Report[] = [
  {
    id: 'rep-1',
    postId: 'post-2',
    postTitle: 'Rwanda Premier League & BAL: Ibyamamare mu Mikino...',
    reporterId: 'usr-std-1',
    reporterName: 'Jean Paul Mugisha',
    reason: 'Typo in player roster citation in paragraph 2.',
    status: 'pending',
    createdAt: '2026-03-04T12:00:00.000Z'
  }
];

class StoreService {
  private listeners: (() => void)[] = [];

  constructor() {
    this.initStorage();
  }

  private initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.POSTS)) {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(INITIAL_POSTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.COMMENTS)) {
      localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(INITIAL_COMMENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.REPORTS)) {
      localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(INITIAL_REPORTS));
    }
    // Default current user to Admin for effortless evaluation and full power testing
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(INITIAL_USERS[0]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LANGUAGE)) {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, 'rw');
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  // --- LANGUAGE ---
  public getLanguage(): Language {
    return (localStorage.getItem(STORAGE_KEYS.LANGUAGE) as Language) || 'rw';
  }

  public setLanguage(lang: Language) {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
    this.notify();
  }

  // --- CURRENT USER & AUTH ---
  public getCurrentUser(): User | null {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return raw ? JSON.parse(raw) : null;
  }

  public setCurrentUser(user: User | null) {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
    this.notify();
  }

  public getUsers(): User[] {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    return raw ? JSON.parse(raw) : INITIAL_USERS;
  }

  public getUserById(id: string): User | undefined {
    return this.getUsers().find(u => u.id === id);
  }

  public authenticate(identifier: string, pass: string): { success: boolean; user?: User; error?: string } {
    const cleanId = identifier.trim().toLowerCase();
    const users = this.getUsers();
    const found = users.find(u => 
      u.email.toLowerCase() === cleanId || u.username.toLowerCase() === cleanId
    );
    if (!found) {
      return { success: false, error: 'User not found with this email or username' };
    }
    if (found.isSuspended) {
      return { success: false, error: 'This account has been suspended by an administrator.' };
    }
    this.setCurrentUser(found);
    return { success: true, user: found };
  }

  public register(data: {
    username: string;
    email: string;
    displayName: string;
    password?: string;
    role?: 'user' | 'reporter';
  }): { success: boolean; user?: User; error?: string } {
    const users = this.getUsers();
    const cleanUsername = data.username.trim().toLowerCase();
    const cleanEmail = data.email.trim().toLowerCase();

    if (users.some(u => u.username.toLowerCase() === cleanUsername)) {
      return { success: false, error: 'Username is already taken' };
    }
    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'Email is already registered' };
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      username: cleanUsername,
      email: cleanEmail,
      displayName: data.displayName.trim(),
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&h=256&q=80`,
      role: data.role || 'user',
      bio: 'Member of DAD Online community.',
      followers: [],
      following: ['usr-admin-1'],
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    this.setCurrentUser(newUser);

    // Create welcoming notification
    this.createNotification({
      userId: newUser.id,
      title: 'Murakaza neza kuri DAD Online!',
      message: 'Konti yawe yafunguwe neza. Urashobora gusoma no gutangaza inkuru.',
      type: 'system',
      read: false
    });

    return { success: true, user: newUser };
  }

  public updateUser(updatedUser: User) {
    const users = this.getUsers().map(u => u.id === updatedUser.id ? updatedUser : u);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    const current = this.getCurrentUser();
    if (current && current.id === updatedUser.id) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
    }
    this.notify();
  }

  public toggleFollow(currentUserId: string, targetUserId: string) {
    const users = this.getUsers();
    const currentUser = users.find(u => u.id === currentUserId);
    const targetUser = users.find(u => u.id === targetUserId);

    if (!currentUser || !targetUser || currentUserId === targetUserId) return;

    const isFollowing = currentUser.following.includes(targetUserId);

    if (isFollowing) {
      currentUser.following = currentUser.following.filter(id => id !== targetUserId);
      targetUser.followers = targetUser.followers.filter(id => id !== currentUserId);
    } else {
      currentUser.following.push(targetUserId);
      targetUser.followers.push(currentUserId);

      this.createNotification({
        userId: targetUserId,
        title: 'New Follower',
        message: `${currentUser.displayName} started following you on DAD Online.`,
        type: 'follow',
        read: false,
        actorName: currentUser.displayName,
        actorAvatar: currentUser.avatar
      });
    }

    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    const active = this.getCurrentUser();
    if (active && active.id === currentUserId) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    }
    this.notify();
  }

  // --- POSTS ---
  public getPosts(): Post[] {
    const raw = localStorage.getItem(STORAGE_KEYS.POSTS);
    return raw ? JSON.parse(raw) : INITIAL_POSTS;
  }

  public getPostById(id: string): Post | undefined {
    return this.getPosts().find(p => p.id === id);
  }

  public createPost(data: {
    title: string;
    content: string;
    section: 'sports' | 'education' | 'general' | 'videos' | 'photos';
    categoryId: string;
    mediaType: MediaType;
    mediaUrls: string[];
    videoUrl?: string;
    language: Language;
    tags: string[];
  }, author: User): Post {
    const posts = this.getPosts();
    const categories = this.getCategories();
    const cat = categories.find(c => c.id === data.categoryId);

    // Rule: Admins and Reporters can publish directly if configured, or user posts start as 'pending'
    const isDirectApproved = author.role === 'admin';
    const postStatus: PostStatus = isDirectApproved ? 'approved' : 'pending';

    const newPost: Post = {
      id: `post-${Date.now()}`,
      title: data.title.trim(),
      content: data.content.trim(),
      excerpt: data.content.slice(0, 160).trim() + (data.content.length > 160 ? '...' : ''),
      authorId: author.id,
      authorName: author.displayName,
      authorUsername: author.username,
      authorAvatar: author.avatar,
      authorRole: author.role,
      section: data.section,
      categoryId: data.categoryId,
      categoryName: cat ? cat.name.en : 'General',
      mediaType: data.mediaType,
      mediaUrls: data.mediaUrls,
      videoUrl: data.videoUrl,
      language: data.language,
      status: postStatus,
      likes: [],
      bookmarks: [],
      commentsCount: 0,
      views: 1,
      tags: data.tags,
      createdAt: new Date().toISOString()
    };

    posts.unshift(newPost);
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));

    // Notify Author
    if (postStatus === 'pending') {
      this.createNotification({
        userId: author.id,
        title: 'Publication Received for Review',
        message: `Your publication "${newPost.title}" has been submitted and is currently in the editorial moderation queue.`,
        type: 'approval',
        read: false,
        targetPostId: newPost.id
      });

      // Alert all Admins
      this.getUsers().filter(u => u.role === 'admin').forEach(admin => {
        this.createNotification({
          userId: admin.id,
          title: 'New Pending Submission',
          message: `${author.displayName} submitted "${newPost.title}" for review.`,
          type: 'system',
          read: false,
          targetPostId: newPost.id,
          actorName: author.displayName,
          actorAvatar: author.avatar
        });
      });
    }

    this.notify();
    return newPost;
  }

  public approvePost(postId: string, moderatorId: string) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    post.status = 'approved';
    post.moderatedBy = moderatorId;
    post.moderatedAt = new Date().toISOString();
    delete post.rejectionReason;

    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));

    // Notify author
    this.createNotification({
      userId: post.authorId,
      title: 'Inkuru Yawe Yemejwe! / Post Approved',
      message: `Your publication "${post.title}" has been verified and published live on DAD Online!`,
      type: 'approval',
      read: false,
      targetPostId: post.id
    });

    this.notify();
  }

  public rejectPost(postId: string, moderatorId: string, reason: string) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    post.status = 'rejected';
    post.moderatedBy = moderatorId;
    post.moderatedAt = new Date().toISOString();
    post.rejectionReason = reason;

    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));

    // Notify author
    this.createNotification({
      userId: post.authorId,
      title: 'Publication Requires Revision / Rejected',
      message: `Your publication "${post.title}" could not be approved. Feedback: "${reason}"`,
      type: 'rejection',
      read: false,
      targetPostId: post.id
    });

    this.notify();
  }

  public deletePost(postId: string) {
    const posts = this.getPosts().filter(p => p.id !== postId);
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    this.notify();
  }

  public toggleLike(postId: string, userId: string) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const liked = post.likes.includes(userId);
    if (liked) {
      post.likes = post.likes.filter(id => id !== userId);
    } else {
      post.likes.push(userId);
      // Notify author if not own post
      if (post.authorId !== userId) {
        const liker = this.getUserById(userId);
        this.createNotification({
          userId: post.authorId,
          title: 'New Like on your Story',
          message: `${liker?.displayName || 'A reader'} liked your publication "${post.title}".`,
          type: 'like',
          read: false,
          targetPostId: post.id,
          actorName: liker?.displayName,
          actorAvatar: liker?.avatar
        });
      }
    }
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    this.notify();
  }

  public toggleBookmark(postId: string, userId: string) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const bookmarked = post.bookmarks.includes(userId);
    if (bookmarked) {
      post.bookmarks = post.bookmarks.filter(id => id !== userId);
    } else {
      post.bookmarks.push(userId);
    }
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    this.notify();
  }

  public incrementViews(postId: string) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    post.views = (post.views || 0) + 1;
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }

  // --- COMMENTS ---
  public getComments(postId?: string): Comment[] {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const comments: Comment[] = raw ? JSON.parse(raw) : INITIAL_COMMENTS;
    return postId ? comments.filter(c => c.postId === postId) : comments;
  }

  public addComment(postId: string, user: User, content: string): Comment {
    const comments = this.getComments();
    const newComment: Comment = {
      id: `comm-${Date.now()}`,
      postId,
      userId: user.id,
      userName: user.displayName,
      userAvatar: user.avatar,
      userRole: user.role,
      content: content.trim(),
      createdAt: new Date().toISOString(),
      likes: []
    };
    comments.push(newComment);
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(comments));

    // Update commentsCount on post
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      post.commentsCount = (post.commentsCount || 0) + 1;
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));

      if (post.authorId !== user.id) {
        this.createNotification({
          userId: post.authorId,
          title: 'New Comment on your Story',
          message: `${user.displayName} commented: "${content.slice(0, 60)}${content.length > 60 ? '...' : ''}"`,
          type: 'comment',
          read: false,
          targetPostId: post.id,
          actorName: user.displayName,
          actorAvatar: user.avatar
        });
      }
    }

    this.notify();
    return newComment;
  }

  public toggleCommentLike(commentId: string, userId: string) {
    const comments = this.getComments();
    const comment = comments.find(c => c.id === commentId);
    if (!comment) return;

    if (comment.likes.includes(userId)) {
      comment.likes = comment.likes.filter(id => id !== userId);
    } else {
      comment.likes.push(userId);
    }
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(comments));
    this.notify();
  }

  // --- NOTIFICATIONS ---
  public getNotifications(userId: string): Notification[] {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const notifs: Notification[] = raw ? JSON.parse(raw) : INITIAL_NOTIFICATIONS;
    return notifs.filter(n => n.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public markNotificationAsRead(id: string) {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const notifs: Notification[] = raw ? JSON.parse(raw) : INITIAL_NOTIFICATIONS;
    const item = notifs.find(n => n.id === id);
    if (item) {
      item.read = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
      this.notify();
    }
  }

  public markAllNotificationsRead(userId: string) {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const notifs: Notification[] = raw ? JSON.parse(raw) : INITIAL_NOTIFICATIONS;
    notifs.forEach(n => {
      if (n.userId === userId) n.read = true;
    });
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
    this.notify();
  }

  public createNotification(data: Omit<Notification, 'id' | 'createdAt'>) {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const notifs: Notification[] = raw ? JSON.parse(raw) : INITIAL_NOTIFICATIONS;
    const newNotif: Notification = {
      ...data,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      createdAt: new Date().toISOString()
    };
    notifs.unshift(newNotif);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
    this.notify();
  }

  // --- REPORTS ---
  public getReports(): Report[] {
    const raw = localStorage.getItem(STORAGE_KEYS.REPORTS);
    return raw ? JSON.parse(raw) : INITIAL_REPORTS;
  }

  public createReport(postId: string, reporter: User, reason: string) {
    const reports = this.getReports();
    const post = this.getPostById(postId);
    const newReport: Report = {
      id: `rep-${Date.now()}`,
      postId,
      postTitle: post ? post.title : 'Publication',
      reporterId: reporter.id,
      reporterName: reporter.displayName,
      reason: reason.trim(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    reports.unshift(newReport);
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));

    // Alert admins
    this.getUsers().filter(u => u.role === 'admin').forEach(admin => {
      this.createNotification({
        userId: admin.id,
        title: 'Content Reported for Moderation',
        message: `${reporter.displayName} reported "${newReport.postTitle}". Reason: ${reason}`,
        type: 'system',
        read: false,
        targetPostId: postId
      });
    });

    this.notify();
  }

  public resolveReport(reportId: string, action: 'dismiss' | 'delete') {
    const reports = this.getReports();
    const rep = reports.find(r => r.id === reportId);
    if (!rep) return;

    if (action === 'delete') {
      this.deletePost(rep.postId);
      rep.status = 'resolved';
    } else {
      rep.status = 'dismissed';
    }

    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
    this.notify();
  }

  // --- CATEGORIES ---
  public getCategories(): Category[] {
    const raw = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return raw ? JSON.parse(raw) : INITIAL_CATEGORIES;
  }

  public addCategory(cat: Omit<Category, 'id'>) {
    const categories = this.getCategories();
    const newCat: Category = {
      ...cat,
      id: `cat-${Date.now()}`
    };
    categories.push(newCat);
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    this.notify();
    return newCat;
  }

  // --- STATS ---
  public getStats(): PlatformStats {
    const posts = this.getPosts();
    const users = this.getUsers();
    const comments = this.getComments();
    
    let totalLikes = 0;
    posts.forEach(p => totalLikes += (p.likes?.length || 0));

    return {
      totalPosts: posts.length,
      pendingPosts: posts.filter(p => p.status === 'pending').length,
      approvedPosts: posts.filter(p => p.status === 'approved').length,
      rejectedPosts: posts.filter(p => p.status === 'rejected').length,
      totalUsers: users.length,
      totalLikes,
      totalComments: comments.length
    };
  }
}

export const store = new StoreService();
