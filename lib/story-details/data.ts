import type { StoryCover, StoryRating } from '@/lib/discover/stories';

export type StoryDetail = {
  title: string;
  /** Category chip shown above the title. */
  genre: string;
  /** Primary genre shown in the story facts panel. */
  primaryGenre: string;
  subgenre: string;
  language: string;
  audience: string;
  wordCount: string;
  readingTime: string;
  rating: StoryRating;
  ratingCount: string;
  author: string;
  cover: StoryCover;
  about: string;
  themes: readonly string[];
};

export type StoryWriter = {
  name: string;
  initials: string;
  country: string;
  genres: readonly string[];
  bio: string;
};

export type RelatedStory = {
  title: string;
  genre: string;
  author: string;
  rating: StoryRating;
  readTime: string;
  cover: StoryCover;
};

export const storyDetail: StoryDetail = {
  title: 'The Last Ferry Home',
  genre: 'Action & Adventure',
  primaryGenre: 'Science Fiction',
  subgenre: 'Thriller',
  language: 'English',
  audience: 'Teen / PG-13 Themes',
  wordCount: '2,400 words',
  readingTime: '12 minutes',
  rating: '4.8',
  ratingCount: '128',
  author: 'Daniel Bennett',
  cover: 'one',
  about:
    'When a forgotten machine opens a doorway to another timeline, a young engineer faces the consequences of altering the past. As realities begin to collide, he must confront impossible choices and uncover the true cost of changing his destiny. Ultimately, he must decide which version of his life is worth saving.',
  themes: ['Time Travel', 'Technology', 'Human Choices'],
};

export const storyWriter: StoryWriter = {
  name: 'Daniel Bennett',
  initials: 'DB',
  country: 'United Kingdom',
  genres: ['Science Fiction', 'Thriller', 'Drama'],
  bio: 'Daniel Bennett writes speculative fiction exploring technology, identity, and human choices. His stories blend imaginative worlds with character-driven narratives that reveal the fears and ambitions behind extraordinary events.',
};

export const relatedStories: readonly RelatedStory[] = [
  {
    title: 'The Last Ferry Home',
    genre: 'Action & Adventure',
    author: 'Daniel Bennett',
    rating: '4.8',
    readTime: '12 min read',
    cover: 'one',
  },
  {
    title: 'Inception',
    genre: 'Animation',
    author: 'Christopher Nolan',
    rating: '4.7',
    readTime: '12 min read',
    cover: 'two',
  },
  {
    title: 'Stranger Things',
    genre: 'Comedy',
    author: 'Duffer Brothers',
    rating: '3.1',
    readTime: '15 min read',
    cover: 'three',
  },
  {
    title: 'Spirited Away',
    genre: 'Crime & Mystery',
    author: 'Hayao Miyazaki',
    rating: '4.5',
    readTime: '18 min read',
    cover: 'four',
  },
  {
    title: 'Portal 2',
    genre: 'Drama',
    author: 'Erik Wolpaw',
    rating: '4.6',
    readTime: '10 min read',
    cover: 'poster',
  },
];
