import type { Metadata } from 'next';
import { DiscoverStories } from '@/components/discover/discover-stories';
import { JoinBanner } from '@/components/home/join-banner';

export const metadata: Metadata = {
  title: 'Discover Stories',
  description: 'Discover original short stories by genre, audience, language, rating, and format.',
};

export default function DiscoverStoriesPage() {
  return (
    <>
      <DiscoverStories />
      <JoinBanner />
    </>
  );
}
