'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';

const genres = [
  'Animation',
  'Comedy',
  'Crime & Mystery',
  'Drama',
  'Faith & Family',
  'Fantasy',
  'Historical',
];

const subgenres = [
  'Espionage & Spy',
  'Martial Arts',
  'Military & War',
  'Survival',
  'Swashbuckler & Pirate',
  'Treasure Hunt',
  'Adult Animation',
  "Children's",
];

const stories = [
  {
    genre: 'Action & Adventure',
    title: 'The Last Ferry Home',
    author: 'Daniel Bennett',
    rating: '4.8',
    readTime: '12 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'one',
    description:
      'An engineer discovers that the experimental machine she built is opening doors she never intended, and each crossing brings her something she cannot explain.',
  },
  {
    genre: 'Animation',
    title: 'Inception',
    author: 'Christopher Nolan',
    rating: '4.7',
    readTime: '14 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'two',
    description:
      'A radio operator begins receiving messages from a future that has not happened yet, and must decide whether to trust the voice warning her about tomorrow.',
  },
  {
    genre: 'Comedy',
    title: 'Stranger Things',
    author: 'Duffer Brothers',
    rating: '3.1',
    readTime: '14 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'three',
    description:
      'One hour disappears from every clock in the city, and a lone investigator realises it will remember it ever existed. Read More',
  },
  {
    genre: 'Crime & Mystery',
    title: 'Spirited Away',
    author: 'Hayao Miyazaki',
    rating: '4.5',
    readTime: '14 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'four',
    description:
      'A city archive turns one of its oldest rooms into a locked room mystery, and a quiet bookbinder discovers every missing page points toward her family.',
  },
  {
    genre: 'Drama',
    title: 'Portal 2',
    author: 'Erik Wolpaw',
    rating: '4.6',
    readTime: '14 min read',
    cover: '/images/home/story-cover-5.png',
    coverClass: 'cover',
    description:
      'When two estranged sisters are forced to return to their childhood home, a single forgotten room reveals the one promise neither of them broke.',
  },
  {
    genre: 'Fantasy',
    title: 'The Paper Kingdom',
    author: 'Amelia Hart',
    rating: '4.4',
    readTime: '16 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'five',
    description:
      'The kingdom folds itself shut every winter, except for the one letter a lonely mapmaker has been waiting to receive.',
  },
  {
    genre: 'Historical',
    title: 'The Long Crossing',
    author: 'Marcus Lee',
    rating: '4.2',
    readTime: '18 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'six',
    description:
      'Three passengers share a carriage across the border and discover that each of them is carrying the same unfinished story.',
  },
  {
    genre: 'Faith & Family',
    title: 'A Place to Begin',
    author: 'Noah Williams',
    rating: '4.1',
    readTime: '11 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'seven',
    description:
      'A father and daughter reopen the town library and find a stack of overdue letters that may change where they belong.',
  },
  {
    genre: 'Comedy',
    title: 'Second Take',
    author: 'Sofia Grant',
    rating: '3.9',
    readTime: '9 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'eight',
    description:
      'A local theatre actor gets one last chance to perfect the speech she has rehearsed every night of her life.',
  },
  {
    genre: 'Crime & Mystery',
    title: 'The Silent Station',
    author: 'Harper Quinn',
    rating: '4.3',
    readTime: '17 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'nine',
    description:
      'At a station with no departures, a night clerk sees the same photograph arrive on every train.',
  },
  {
    genre: 'Drama',
    title: 'Still Waters',
    author: 'Ethan Cole',
    rating: '4.0',
    readTime: '13 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'ten',
    description:
      'An old fisherman teaches his grandson to read the lake, unaware that the next storm will change both of their futures.',
  },
  {
    genre: 'Animation',
    title: 'Beyond the Blue',
    author: 'Mina Park',
    rating: '4.6',
    readTime: '10 min read',
    cover: '/images/home/story-wave.png',
    coverClass: 'eleven',
    description:
      'A small comet decides that the stars have not seen enough of the world, so she begins a journey toward morning.',
  },
] as const;

function FilterCheckbox({ label, checked = false }: { label: string; checked?: boolean }) {
  const [selected, setSelected] = useState(checked);

  return (
    <label className="discover-filter__checkbox">
      <input type="checkbox" checked={selected} onChange={(event) => setSelected(event.target.checked)} />
      <span className="discover-filter__box" aria-hidden />
      <span>{label}</span>
    </label>
  );
}

function FilterSection({
  title,
  items,
  initiallySelected,
}: {
  title: string;
  items: readonly string[];
  initiallySelected?: readonly string[];
}) {
  return (
    <section className="discover-filter">
      <h2 className="discover-filter__title">{title}</h2>
      <div className="discover-filter__items">
        {items.map((item) => (
          <FilterCheckbox key={item} label={item} checked={initiallySelected?.includes(item)} />
        ))}
      </div>
    </section>
  );
}

function Pencils({ rating }: { rating: string }) {
  return (
    <span className="discover-story-card__pencils" aria-label={`${rating} rating`}>
      {[1, 2, 3, 4, 5].map((pencil) => (
        <span
          key={pencil}
          className={`discover-story-card__pencil${
            Number(rating) >= pencil ? ' discover-story-card__pencil--filled' : ''
          }`}
        >
          /
        </span>
      ))}
    </span>
  );
}

export function DiscoverStories() {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');

  const filteredStories = useMemo(() => {
    const normalized = appliedQuery.trim().toLowerCase();
    if (!normalized) return stories;

    return stories.filter((story) =>
      [story.title, story.author, story.genre].some((value) => value.toLowerCase().includes(normalized)),
    );
  }, [appliedQuery]);

  return (
    <main className="discover-page">
      <section className="discover-hero">
        <div className="discover-hero__inner">
          <h1>Discover Stories</h1>
          <form
            className="discover-hero__search"
            onSubmit={(event) => {
              event.preventDefault();
              setAppliedQuery(query);
            }}
          >
            <label className="discover-hero__sr-only" htmlFor="discover-search">
              Search stories
            </label>
            <input
              id="discover-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
            />
            <button type="submit" aria-label="Search stories">
              <Image src="/icons/home/search.svg" alt="" width={21} height={21} />
            </button>
          </form>
        </div>
      </section>

      <section className="discover-results">
        <aside className="discover-sidebar" aria-label="Story filters">
          <FilterSection title="Genre" items={genres} initiallySelected={['Animation', 'Comedy', 'Crime & Mystery', 'Drama']} />
          <FilterSection title="Subgenre" items={subgenres} />
          <FilterSection title="Language" items={['English', 'French', 'Spanish']} initiallySelected={['English']} />
          <FilterSection title="Audience Rating" items={['All Ages', 'Teens 13+', 'Older Teens 16+', 'Mature 18+']} initiallySelected={['All Ages']} />
          <FilterSection title="Minimum Rating" items={['Any Rating', '3 pencils and above', '4 pencils and above']} initiallySelected={['Any Rating']} />
        </aside>

        <div className="discover-content">
          <header className="discover-toolbar">
            <h2>
              <strong>{filteredStories.length}</strong> Stories Found
            </h2>
            <div className="discover-toolbar__actions">
              <button type="button" className="discover-toolbar__sort">
                Sort
                <Image src="/icons/home/genre-arrow.svg" alt="" width={14} height={26} />
              </button>
              <button type="button" className="discover-toolbar__layout" aria-label="Grid layout">
                <span />
                <span />
                <span />
                <span />
              </button>
            </div>
          </header>

          <div className="discover-tags" aria-label="Active filters">
            <button type="button">Science Fiction ×</button>
            <button type="button">Thriller ×</button>
            <button type="button">English ×</button>
            <button type="button">Teen / PG-13 Themes ×</button>
            <button type="button" className="discover-tags__clear">Clear All</button>
            <button type="button" className="discover-tags__more">+ 4 pencils ×</button>
          </div>

          <div className="discover-story-list">
            {filteredStories.map((story) => (
              <article className="discover-story-card" key={story.title}>
                <div className={`discover-story-card__cover discover-story-card__cover--${story.coverClass}`}>
                  {story.coverClass === 'cover' ? (
                    <Image src={story.cover} alt="" fill sizes="32rem" />
                  ) : (
                    <Image src={story.cover} alt="" fill sizes="32rem" />
                  )}
                </div>
                <div className="discover-story-card__body">
                  <span className="discover-story-card__genre">{story.genre}</span>
                  <div className="discover-story-card__heading">
                    <div>
                      <h3>{story.title}</h3>
                      <p className="discover-story-card__author">
                        by <strong>{story.author}</strong>
                      </p>
                    </div>
                    <div className="discover-story-card__rating">
                      <Pencils rating={story.rating} />
                      <strong>{story.rating}</strong>
                    </div>
                  </div>
                  <p className="discover-story-card__description">{story.description}</p>
                  <div className="discover-story-card__footer">
                    <button type="button">View Story</button>
                    <p>
                      <Image src="/icons/home/genre-arrow.svg" alt="" width={14} height={26} />
                      {story.readTime}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredStories.length > 0 ? (
            <button type="button" className="discover-results__load-more">Load More</button>
          ) : null}
        </div>
      </section>
    </main>
  );
}
