import type { Metadata } from 'next';
import { JoinBanner } from '@/components/home/join-banner';
import { StoryDetailsView } from '@/components/story-details/story-details-view';
import { storyDetail } from '@/lib/story-details/data';

export const metadata: Metadata = {
  title: storyDetail.title,
  description: storyDetail.about,
};

export default function StoryDetailsPage() {
  return (
    <>
      <StoryDetailsView />
      <JoinBanner />
    </>
  );
}
