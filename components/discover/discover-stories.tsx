'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  STORIES_PAGE_SIZE,
  activeFilterTags,
  filterGroups,
  stories,
  type DiscoverStory,
  type FilterGroup,
  type StoryCover,
} from '@/lib/discover/stories';

const SPRITE_SRC = '/images/home/story-wave.png';
const POSTER_SRC = '/images/home/story-cover-5.png';

function FilterCheckbox({ label, checked }: { label: string; checked: boolean }) {
  const [selected, setSelected] = useState(checked);

  return (
    <label className="discover-filter__option" data-checked={selected}>
      <input type="checkbox" checked={selected} onChange={(event) => setSelected(event.target.checked)} />
      <span className="discover-filter__box" aria-hidden />
      <span>{label}</span>
    </label>
  );
}

function FilterSection({ group }: { group: FilterGroup }) {
  return (
    <section className="discover-filter" aria-labelledby={`discover-filter-${group.title}`}>
      <h2 className="discover-filter__title" id={`discover-filter-${group.title}`}>
        {group.title}
      </h2>
      <div className="discover-filter__items">
        {group.items.map((item) => (
          <FilterCheckbox key={item} label={item} checked={group.selected.includes(item)} />
        ))}
        {group.moreLabel ? (
          <button type="button" className="discover-filter__more">
            {group.moreLabel}
          </button>
        ) : null}
      </div>
    </section>
  );
}

function StoryCoverArt({ cover }: { cover: StoryCover }) {
  return (
    <figure className={`discover-story-card__cover discover-story-card__cover--${cover}`}>
      {cover === 'poster' ? (
        <Image src={POSTER_SRC} alt="" width={1024} height={342} sizes="24rem" className="discover-story-card__poster" />
      ) : (
        <span className="discover-story-card__layer">
          <Image src={SPRITE_SRC} alt="" width={2172} height={724} sizes="1520px" className="discover-story-card__sprite" />
        </span>
      )}
    </figure>
  );
}

function StoryCard({ story }: { story: DiscoverStory }) {
  const pencilsSrc = `/icons/discover/pencils-${story.rating.replace('.', '-')}.svg`;

  return (
    <article className="discover-story-card">
      <StoryCoverArt cover={story.cover} />
      <div className="discover-story-card__body">
        <div className="discover-story-card__top">
          <span className="discover-story-card__genre">{story.genre}</span>
          <p className="discover-story-card__meta">
            <span>{story.language}</span>
            <span aria-hidden className="discover-story-card__dot" />
            <span>{story.audience}</span>
          </p>
        </div>

        <h3 className="discover-story-card__title">{story.title}</h3>

        <div className="discover-story-card__byline">
          <p className="discover-story-card__author">
            by <strong>{story.author}</strong>
          </p>
          <span aria-hidden className="discover-story-card__separator" />
          <Image
            src={pencilsSrc}
            alt=""
            width={95}
            height={16}
            className="discover-story-card__pencils"
          />
          <p className="discover-story-card__rating">
            <span className="sr-only">Rated </span>
            {story.rating}
          </p>
        </div>

        <hr className="discover-story-card__line" />

        <p className="discover-story-card__description">
          {story.description}{' '}
          <button type="button" className="discover-story-card__more">
            Read More
          </button>
        </p>

        <div className="discover-story-card__footer">
          <button type="button" className="discover-story-card__cta">
            View Story
          </button>
          <p className="discover-story-card__read-time">
            <Image src="/icons/discover/clock.svg" alt="" width={19} height={19} />
            {story.readTime}
          </p>
        </div>
      </div>
    </article>
  );
}

export function DiscoverStories() {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(STORIES_PAGE_SIZE);

  const filteredStories = useMemo(() => {
    const normalized = appliedQuery.trim().toLowerCase();
    if (!normalized) return stories;

    return stories.filter((story) =>
      [story.title, story.author, story.genre].some((value) => value.toLowerCase().includes(normalized)),
    );
  }, [appliedQuery]);

  const visibleStories = filteredStories.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredStories.length;

  return (
    <main className="discover-page">
      <section className="discover-hero" aria-labelledby="discover-title">
        <div className="discover-hero__bg" aria-hidden />
        <div className="discover-hero__inner">
          <h1 id="discover-title">Discover stories</h1>
          <p className="discover-hero__subtitle">
            Explore original short stories across genres and discover your next great read.
          </p>
          <form
            className="discover-hero__search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              setAppliedQuery(query);
              setVisibleCount(STORIES_PAGE_SIZE);
            }}
          >
            <label className="sr-only" htmlFor="discover-search">
              Search stories
            </label>
            <input
              id="discover-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Stories"
            />
            <button type="submit" aria-label="Search stories">
              <Image src="/icons/home/search.svg" alt="" width={21} height={21} />
            </button>
          </form>
        </div>
      </section>

      <nav className="discover-crumbs" aria-label="Breadcrumb">
        <ol className="discover-crumbs__list">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-hidden className="discover-crumbs__slash">
            /
          </li>
          <li aria-current="page" className="discover-crumbs__current">
            Discover Stories
          </li>
        </ol>
        <hr className="discover-crumbs__line" />
      </nav>

      <div className="discover-results">
        <aside className="discover-sidebar" aria-label="Story filters">
          <div className="discover-sidebar__header">
            <h2>Filters</h2>
            <button type="button">Clear All Filters</button>
          </div>
          {filterGroups.map((group) => (
            <FilterSection key={group.title} group={group} />
          ))}
        </aside>

        <section className="discover-content" aria-label="Story results">
          <header className="discover-toolbar">
            <h2>{filteredStories.length} stories found</h2>
            <div className="discover-toolbar__actions">
              <span className="discover-toolbar__label">Sort by:</span>
              <button type="button" className="discover-toolbar__sort">
                Relevance
                <span className="discover-toolbar__chevron" aria-hidden>
                  <Image src="/icons/discover/sort-chevron.svg" alt="" width={14} height={12} />
                </span>
              </button>
            </div>
          </header>

          <ul className="discover-tags" aria-label="Active filters">
            {activeFilterTags.map((tag) => (
              <li key={tag}>
                <button type="button" className="discover-tags__tag" aria-label={`Remove ${tag} filter`}>
                  {tag}
                  <Image src="/icons/discover/tag-close.svg" alt="" width={9} height={9} />
                </button>
              </li>
            ))}
            <li>
              <button type="button" className="discover-tags__clear">
                Clear All
              </button>
            </li>
          </ul>

          {visibleStories.length > 0 ? (
            <div className="discover-story-list">
              {visibleStories.map((story) => (
                <StoryCard key={story.title} story={story} />
              ))}
            </div>
          ) : (
            <p className="discover-empty">No stories match your search.</p>
          )}

          {canLoadMore ? (
            <button
              type="button"
              className="discover-results__load-more"
              onClick={() => setVisibleCount((count) => count + STORIES_PAGE_SIZE)}
            >
              Load More
            </button>
          ) : null}
        </section>
      </div>
    </main>
  );
}
