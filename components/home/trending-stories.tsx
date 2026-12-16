'use client';

import { OverlayScroll } from '@/components/ui/overlay-scroll';
import type { TrendingStory } from '@/lib/site/home-content';
import { trendingStories } from '@/lib/site/home-content';
import type { OverlayScrollbarsComponentRef } from 'overlayscrollbars-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

function StoryCard({ story }: { story: TrendingStory }) {
  return (
    <article className="trending-story-card">
      <div className="trending-story-card__cover">
        {'cover' in story.cover ? (
          <Image
            src={story.cover.src}
            alt=""
            width={1024}
            height={342}
            className="trending-story-card__cover-image"
          />
        ) : (
          <Image
            src={story.cover.src}
            alt=""
            width={2172}
            height={724}
            className={`trending-story-card__cover-wave trending-story-card__cover-wave--${trendingStories.indexOf(story) + 1}`}
          />
        )}
        <p className="trending-story-card__genre">
          {story.genre}
        </p>
      </div>
      <div className="trending-story-card__body">
        <h3 className="trending-story-card__title">{story.title}</h3>
        <p className="trending-story-card__author">by {story.author}</p>
        <div className="trending-story-card__divider" />
        <div className="trending-story-card__meta">
          <p className="trending-story-card__rating">
            <Image src="/icons/home/pencils.svg" alt="" width={76} height={13} className="trending-story-card__pencils" />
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
          <Image
            src="/icons/home/carousel-next.svg"
            alt=""
            width={70}
            height={70}
            className="trending-stories__arrow-icon trending-stories__arrow-icon--flipped"
          />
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
          <Image src="/icons/home/carousel-next.svg" alt="" width={70} height={70} className="trending-stories__arrow-icon" />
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
