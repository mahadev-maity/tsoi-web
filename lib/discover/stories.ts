export type StoryRating = '4.8' | '4.7' | '3.1' | '4.5' | '4.6';

export type StoryCover = 'one' | 'two' | 'three' | 'four' | 'poster';

export type DiscoverStory = {
  genre: string;
  title: string;
  author: string;
  rating: StoryRating;
  readTime: string;
  language: string;
  audience: string;
  cover: StoryCover;
  description: string;
};

export type FilterGroup = {
  title: string;
  items: readonly string[];
  selected: readonly string[];
  moreLabel?: string;
};

export const STORIES_PAGE_SIZE = 5;

export const filterGroups: readonly FilterGroup[] = [
  {
    title: 'Genre',
    items: [
      'Action & Adventure',
      'Animation',
      'Comedy',
      'Crime & Mystery',
      'Drama',
      'Faith & Family',
      'Fantasy',
      'Historical',
    ],
    selected: [],
    moreLabel: '+ 6 more',
  },
  {
    title: 'Subgenre',
    items: [
      'Espionage & Spy',
      'Martial Arts',
      'Military & War',
      'Survival',
      'Swashbuckler & Pirate',
      'Treasure Hunt',
      'Adult Animation',
      "Children's",
    ],
    selected: [],
    moreLabel: '+ 76 more',
  },
  { title: 'Language', items: ['English', 'French', 'Spanish'], selected: ['English'] },
  {
    title: 'Audience Rating',
    items: ['All Ages', 'Teens 13+', 'Older Teens 16+', 'Mature 18+'],
    selected: ['All Ages'],
  },
  {
    title: 'Minimum Rating',
    items: ['Any Rating', '3 pencils and above', '4 pencils and above'],
    selected: ['Any Rating'],
  },
];

export const activeFilterTags = [
  'Science Fiction',
  'Thriller',
  'English',
  'Teen / PG-13 Themes',
  '4+ pencils',
] as const;

const LANGUAGE = 'English';
const AUDIENCE = 'Teen / PG-13 Themes';

export const stories: readonly DiscoverStory[] = [
  {
    genre: 'Action & Adventure',
    title: 'The Last Ferry Home',
    author: 'Daniel Bennett',
    rating: '4.8',
    readTime: '12 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'one',
    description:
      'An engineer discovers that the experimental machine she built is opening doors she never intended, and each crossing costs her something she cannot get back',
  },
  {
    genre: 'Animation',
    title: 'Inception',
    author: 'Christopher Nolan',
    rating: '4.7',
    readTime: '14 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'two',
    description:
      'A radio operator begins receiving messages from a future that has not happened yet, and must decide whether to trust the voice warning her about tomorrow.',
  },
  {
    genre: 'Comedy',
    title: 'Stranger Things',
    author: 'Duffer Brothers',
    rating: '3.1',
    readTime: '14 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'three',
    description:
      'One hour disappears from every clock in the city, and a lone investigator realises that only she remembers it ever existed.',
  },
  {
    genre: 'Crime & Mystery',
    title: 'Spirited Away',
    author: 'Hayao Miyazaki',
    rating: '4.5',
    readTime: '11 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'four',
    description:
      'After a lab accident splinters the timeline, a physicist wakes each morning in a slightly different version of her own life, hunting for the one that is real.',
  },
  {
    genre: 'Drama',
    title: 'Portal 2',
    author: 'Erik Wolpaw',
    rating: '4.6',
    readTime: '13 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'poster',
    description:
      'After a lab accident splinters the timeline, a physicist wakes each morning in a slightly different version of her own life, hunting for the one that is real.',
  },
  {
    genre: 'Fantasy',
    title: 'The Paper Kingdom',
    author: 'Amelia Hart',
    rating: '4.6',
    readTime: '16 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'one',
    description:
      'The kingdom folds itself shut every winter, except for the one letter a lonely mapmaker has been waiting to receive.',
  },
  {
    genre: 'Historical',
    title: 'The Long Crossing',
    author: 'Marcus Lee',
    rating: '4.5',
    readTime: '18 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'two',
    description:
      'Three passengers share a carriage across the border and discover that each of them is carrying the same unfinished story.',
  },
  {
    genre: 'Faith & Family',
    title: 'A Place to Begin',
    author: 'Noah Williams',
    rating: '4.7',
    readTime: '11 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'three',
    description:
      'A father and daughter reopen the town library and find a stack of overdue letters that may change where they belong.',
  },
  {
    genre: 'Comedy',
    title: 'Second Take',
    author: 'Sofia Grant',
    rating: '3.1',
    readTime: '9 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'four',
    description:
      'A local theatre actor gets one last chance to perfect the speech she has rehearsed every night of her life.',
  },
  {
    genre: 'Crime & Mystery',
    title: 'The Silent Station',
    author: 'Harper Quinn',
    rating: '4.5',
    readTime: '17 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'poster',
    description:
      'At a station with no departures, a night clerk sees the same photograph arrive on every train.',
  },
  {
    genre: 'Drama',
    title: 'Still Waters',
    author: 'Ethan Cole',
    rating: '4.6',
    readTime: '13 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'one',
    description:
      'An old fisherman teaches his grandson to read the lake, unaware that the next storm will change both of their futures.',
  },
  {
    genre: 'Animation',
    title: 'Beyond the Blue',
    author: 'Mina Park',
    rating: '4.7',
    readTime: '10 min read',
    language: LANGUAGE,
    audience: AUDIENCE,
    cover: 'two',
    description:
      'A small comet decides that the stars have not seen enough of the world, so she begins a journey toward morning.',
  },
];
