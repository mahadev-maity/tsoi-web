export const genres = [
  'All',
  'Action & Adventure',
  'Animation',
  'Comedy',
  'Crime & Mystery',
  'Drama',
  'Faith & Family',
  'Fantasy',
  'Historical',
] as const;

export type StoryCover =
  | { src: '/images/home/story-wave.png'; left: string; top: string; width: string }
  | { src: '/images/home/story-cover-5.png'; cover: true };

export type TrendingStory = {
  genre: string;
  title: string;
  author: string;
  rating: string;
  readTime: string;
  cover: StoryCover;
};

const wave = '/images/home/story-wave.png' as const;

export const trendingStories: TrendingStory[] = [
  {
    genre: 'Action & Adventure',
    title: 'The Last Ferry Home',
    author: 'Daniel Bennett',
    rating: '4.8',
    readTime: '12 min read',
    cover: { src: wave, left: '-8.72%', top: '-20.78%', width: '631.4%' },
  },
  {
    genre: 'Animation',
    title: 'Inception',
    author: 'Christopher Nolan',
    rating: '4.7',
    readTime: '12 min read',
    cover: { src: wave, left: '-112.35%', top: '-20.98%', width: '633.24%' },
  },
  {
    genre: 'Comedy',
    title: 'Stranger Things',
    author: 'Duffer Brothers',
    rating: '3.1',
    readTime: '15 min read',
    cover: { src: wave, left: '-215.28%', top: '-20.98%', width: '633.24%' },
  },
  {
    genre: 'Crime & Mystery',
    title: 'Spirited Away',
    author: 'Hayao Miyazaki',
    rating: '4.5',
    readTime: '18 min read',
    cover: { src: wave, left: '-421.28%', top: '-20.98%', width: '633.24%' },
  },
  {
    genre: 'Drama',
    title: 'Portal 2',
    author: 'Erik Wolpaw',
    rating: '4.6',
    readTime: '10 min read',
    cover: { src: '/images/home/story-cover-5.png', cover: true },
  },
];

export const audiences = [
  {
    id: 'writers',
    badge: 'For writers',
    title: 'Share Your Short Stories.',
    image: '/images/home/writers.jpg',
    imageAlt: 'Person writing with a pen in a notebook',
    action: 'Share Your Stories',
    href: '/login',
    points: [
      'Build your profile. Set up your writer page so readers can find you.',
      'Upload your stories. Safe in our secure, view-only reader.',
      'Grow your audience. Earn pencil ratings and get noticed by industry buyers.',
      'Earn royalties as people read.',
      'Flexible Plans. Start free or unlock more with simple plans.',
    ],
    imageSide: 'left' as const,
  },
  {
    id: 'readers',
    badge: 'For readers',
    title: 'Discover Short Stories.',
    image: '/images/home/readers.jpg',
    imageAlt: 'Hands turning the page of an open book',
    action: 'Start Reading',
    href: '/discover-stories',
    points: [
      'Set your tastes. Create a free account and pick your favorite genres.',
      'Discover and read. Browse original short stories filtered by what you love.',
      'Follow favorite writers. Get notified whenever they share a new stories.',
      'Rate and discuss. Award up to five pencils and share your thoughts in the Chatter Box.',
      'Whether you come to read, showcase, or discover, TSOI is your home for short stories.',
    ],
    imageSide: 'right' as const,
  },
  {
    id: 'buyers',
    badge: 'For industry buyers',
    title: 'Scout Original Short Stories.',
    image: '/images/home/buyers.png',
    imageAlt: 'Vintage film camera, film reel, and a production clapperboard',
    action: 'Explore Buyer Access',
    href: '/login',
    points: [
      'Explore standout stories. Filter short stories by genre and ratings.',
      'Real audience proof. Spot breakout stories backed by reader ratings and buzz.',
      'Team collaboration. Highlight passages and share private team notes.',
      'Protected scouting. Review storys inside our secure, view-only reader.',
      'Connect with writers directly. Reach out about stories you love.',
    ],
    imageSide: 'left' as const,
  },
] as const;

export const valueCards = [
  {
    number: '01',
    title: 'Story & IP Protection',
    tone: 'brand' as const,
    numberClass: 'bottom-0 left-[-3.9rem] text-brand-soft',
    items: [
      'Copyright. Writers retain full ownership of every story they share on TSOI.',
      'No AI Training. We do not train AI models on writer’s work, and we block AI scraping.',
      'We protect stories. No downloads or copy pasting. We use screen shields and watermarks.',
    ],
  },
  {
    number: '02',
    title: 'Platform & Community Experience',
    tone: 'dark' as const,
    numberClass: 'top-0 right-[-4rem] text-[#424242]',
    titleClass: 'mt-[14.8rem]',
    items: [
      'Human-led stories. Every story is created, shaped, and guided by a human writer.',
      'Accessibility. Read Anywhere. Read cleanly across web, iOS, and Android.',
      'Safe, respectful community. A welcoming space free from bullying, harassment, or abuse.',
    ],
  },
  {
    number: '03',
    title: 'Trust & Transparency',
    tone: 'dark' as const,
    numberClass: 'bottom-0 right-[-4.3rem] text-[#424242]',
    items: [
      'Your concerns matter. We want to hear your constructive feedback and concerns.',
      'Confidentiality. We safeguard the privacy of every writer, reader, and industry buyer across our platform.',
      'Writer Transparency. Clear reading tracking, straightforward royalties, and zero hidden commissions.',
    ],
  },
] as const;

export const chatterComments = [
  {
    name: 'Maya R.',
    quote: 'The ending stayed with me all week. That last image of the empty kitchen says everything.',
    avatar: '/images/home/avatar-maya.png',
  },
  {
    name: 'Daniel K.',
    quote: 'I read it twice. The second time, the opening paragraph felt completely different.',
    avatar: '/images/home/avatar-daniel.png',
  },
  {
    name: 'Priya S.',
    quote: 'Loved how much is left unsaid between the two sisters.',
    avatar: '/images/home/avatar-priya.png',
  },
  {
    name: 'Kwame A.',
    quote: 'The sisters’ quiet moments stayed with me long after.',
    avatar: '/images/home/avatar-kwame.png',
  },
] as const;
