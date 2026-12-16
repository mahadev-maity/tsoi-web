import { stories, type DiscoverStory } from '@/lib/discover/stories';

export type WriterGenreIcon = 'science-fiction' | 'thriller' | 'drama';

export type WriterGenre = {
  label: string;
  icon: WriterGenreIcon;
  width: number;
  height: number;
};

export type WriterProfile = {
  name: string;
  initials: string;
  country: string;
  primaryGenres: readonly WriterGenre[];
  bio: string;
  storyCount: number;
};

export const writerProfile: WriterProfile = {
  name: 'Daniel Bennett',
  initials: 'DB',
  country: 'United Kingdom',
  primaryGenres: [
    { label: 'Science Fiction', icon: 'science-fiction', width: 23.9831, height: 30 },
    { label: 'Thriller', icon: 'thriller', width: 28.4399, height: 30 },
    { label: 'Drama', icon: 'drama', width: 29.9983, height: 30 },
  ],
  bio: 'Daniel Bennett writes speculative fiction exploring technology, identity and the consequences of human choices. His stories combine imaginative worlds with character-driven storytelling, often examining how extraordinary circumstances reveal ordinary human fears and ambitions.',
  storyCount: 5,
};

/** Stories published by the writer (mock data until the writers API exists). */
export const writerStories: readonly DiscoverStory[] = stories.slice(0, writerProfile.storyCount);
