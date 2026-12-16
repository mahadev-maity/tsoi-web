import { ChatterBox } from '@/components/home/chatter-box';
import { HomeHero } from '@/components/home/home-hero';
import { HowItWorks } from '@/components/home/how-it-works';
import { JoinBanner } from '@/components/home/join-banner';
import { TrendingStories } from '@/components/home/trending-stories';
import { TsoiValues } from '@/components/home/tsoi-values';
import type { Metadata } from 'next';
import '@/styles/features/_home.scss';

export const metadata: Metadata = {
  title: 'Where short stories find their readers',
  description:
    'Tha Short of It (TSOI) connects short story writers, active readers, and the film and TV industry.',
};

export default function HomePage() {
  return (
    <main className="home-page">
      <HomeHero />
      <TrendingStories />
      <HowItWorks />
      <TsoiValues />
      <ChatterBox />
      <JoinBanner />
    </main>
  );
}
