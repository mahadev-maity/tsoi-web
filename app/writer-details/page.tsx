import type { Metadata } from 'next';
import { JoinBanner } from '@/components/home/join-banner';
import { WriterDetailsView } from '@/components/writer-details/writer-details-view';
import { writerProfile } from '@/lib/writer-details/data';

export const metadata: Metadata = {
  title: writerProfile.name,
  description: writerProfile.bio,
};

export default function WriterDetailsPage() {
  return (
    <>
      <WriterDetailsView />
      <JoinBanner />
    </>
  );
}
