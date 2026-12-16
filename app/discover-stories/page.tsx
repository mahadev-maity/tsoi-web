import type { Metadata } from 'next';
import { DiscoverStories } from '@/components/discover/discover-stories';

export const metadata: Metadata = {
  title: 'Discover Stories',
  description: 'Discover original short stories by genre, audience, language, rating, and format.',
};

export default function DiscoverStoriesPage() {
  return <DiscoverStories />;
}
