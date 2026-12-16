'use client';

import { OverlayScroll } from '@/components/ui/overlay-scroll';
import type { TrendingStory } from '@/lib/site/home-content';
import { trendingStories, trendingStoryWaveSrc } from '@/lib/site/home-content';
import type { OverlayScrollbarsComponentRef } from 'overlayscrollbars-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

const pencilIcons = {
  3: '/icons/home/pencils-3.svg',
  4: '/icons/home/pencils-4.svg',
  5: '/icons/home/pencils.svg',
} as const;

function StoryCard({ story }: { story: TrendingStory }) {
  return (
    <article className="trending-story-card">
      <div className="trending-story-card__cover">
        {story.waves.map((wave) => (
          <div key={wave.left} className="trending-story-card__wave-layer">
            <Image
              src={trendingStoryWaveSrc}
              alt=""
              width={2172}
              height={724}
              className="trending-story-card__wave"
              style={{ left: wave.left, top: wave.top, width: wave.width }}
            />
          </div>
        ))}
        {story.overlay ? (
          <Image src={story.overlay} alt="" width={1024} height={342} className="trending-story-card__overlay" />
        ) : null}
        <p className="trending-story-card__genre">{story.genre}</p>
      </div>
      <div className="trending-story-card__body">
        <h3 className="trending-story-card__title">{story.title}</h3>
        <div className="trending-story-card__divider" />
        <p className="trending-story-card__author">by {story.author}</p>
        <div className="trending-story-card__meta">
          <p className="trending-story-card__rating">
            <Image
              src={pencilIcons[story.pencils]}
              alt=""
              width={76}
              height={13}
              className="trending-story-card__pencils"
            />
            {story.rating}
          </p>
          <p className="trending-story-card__read-time">{story.readTime}</p>
        </div>
      </div>
    </article>
  );
}

export function TrendingStories() {
  const scroller = useRef<OverlayScrollbarsComponentRef<'div'>>(null);

  const scrollByCard = (direction: 1 | -1) => {
    scroller.current?.osInstance()?.elements().viewport.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <section id="stories" className="trending-stories">
      <div className="home-container">
        <h2 className="home-section-title">
          Trending Stories
        </h2>
        <p className="home-section-description">
          Most read by the TSOI community this month.
        </p>
      </div>

      <div className="trending-stories__carousel">
        <button
          type="button"
          aria-label="Previous stories"
          onClick={() => scrollByCard(-1)}
          className="trending-stories__arrow trending-stories__arrow--previous"
        >
          <Image src="/icons/home/carousel-arrow-prev.svg" alt="" width={42} height={25} className="trending-stories__arrow-icon" />
        </button>
        <OverlayScroll
          ref={scroller}
          className="home-container"
          options={{ overflow: { x: 'scroll', y: 'hidden' } }}
        >
          <div className="trending-stories__track">
            {trendingStories.map((story) => (
              <StoryCard key={story.title} story={story} />
            ))}
          </div>
        </OverlayScroll>
        <button
          type="button"
          aria-label="Next stories"
          onClick={() => scrollByCard(1)}
          className="trending-stories__arrow trending-stories__arrow--next"
        >
          <Image src="/icons/home/carousel-arrow-next.svg" alt="" width={42} height={25} className="trending-stories__arrow-icon" />
        </button>
      </div>

      <div className="trending-stories__view-all">
        <Link
          href="/discover-stories"
          className="trending-stories__view-all-button"
        >
          View all stories
        </Link>
      </div>
    </section>
  );
}
