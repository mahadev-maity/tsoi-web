'use client';

import { OverlayScroll } from '@/components/ui/overlay-scroll';
import { genres } from '@/lib/site/home-content';
import Image from 'next/image';
import { useState } from 'react';

export function HomeHero() {
  const [genre, setGenre] = useState<(typeof genres)[number]>('All');
  const [query, setQuery] = useState('');

  return (
    <section className="home-hero">
      <Image
        src="/images/home/hero-glow.svg"
        alt=""
        width={1443}
        height={1443}
        priority
        className="home-hero__glow"
      />
      <div className="home-container home-hero__inner">
        <h1 className="home-hero__title">
          Where short{' '}
          <span className="home-hero__title-mark">
            <Image
              src="/images/home/stories-circle.svg"
              alt=""
              width={313}
              height={108}
              className="home-hero__story-circle"
            />
            <span className="home-hero__story-label">stories</span>
          </span>{' '}
          find their readers.
        </h1>
        <p className="home-hero__description">
          Tha Short of It (TSOI) connects short story writers, active readers, and the film and TV industry.
        </p>

        <form
          className="home-hero__search"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="story-search" className="home-hero__sr-only">
            Search stories, writers or genres
          </label>
          <input
            id="story-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search stories, writers or genres"
            className="home-hero__search-input"
          />
          <button
            type="submit"
            aria-label="Search"
            className="home-hero__search-button"
          >
            <Image src="/icons/home/search.svg" alt="" width={21} height={21} className="home-hero__search-icon" />
          </button>
        </form>

        <div className="home-hero__genres">
          <p className="home-hero__genres-label">
            Browse by genre:
          </p>
          <OverlayScroll className="home-hero__genre-scroll" options={{ overflow: { x: 'scroll', y: 'hidden' } }}>
            <div className="home-hero__genre-list">
              {genres.map((item) => {
                const active = item === genre;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setGenre(item)}
                    className={`home-hero__genre${active ? ' home-hero__genre--active' : ''}`}
                  >
                    {item}
                  </button>
                );
              })}
              <button
                type="button"
                className="home-hero__all-genres"
              >
                All Genres
                <Image
                  src="/icons/home/genre-arrow.svg"
                  alt=""
                  width={14}
                  height={26}
                  className="home-hero__genre-arrow"
                />
              </button>
            </div>
          </OverlayScroll>
        </div>
      </div>
    </section>
  );
}
