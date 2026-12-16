'use client';

import { OverlayScroll } from '@/components/ui/overlay-scroll';
import { genres } from '@/lib/site/home-content';
import { pageContainer } from '@/lib/site/layout';
import Image from 'next/image';
import { useState } from 'react';

export function HomeHero() {
  const [genre, setGenre] = useState<(typeof genres)[number]>('All');
  const [query, setQuery] = useState('');

  return (
    <section className="relative mt-[-9.6rem] overflow-hidden bg-black text-white min-[1200px]:-mt-30.75">
      <Image
        src="/images/home/hero-glow.svg"
        alt=""
        width={1443}
        height={1443}
        priority
        className="pointer-events-none absolute -top-16 left-1/2 w-[144.3rem] max-w-none -translate-x-1/2 min-[1200px]:top-[-13.7rem]"
      />
      <div className={`${pageContainer} relative pt-[16.9rem] pb-[5.7rem] min-[1200px]:pt-[19.6rem]`}>
        <h1 className="mx-auto max-w-[105.6rem] text-center text-[4.2rem] leading-12.5 font-semibold tracking-[-0.08rem] min-[768px]:text-[6.4rem] min-[768px]:leading-18 min-[1200px]:text-[8rem] min-[1200px]:leading-22.25 min-[1200px]:tracking-[-0.16rem]">
          Where short{' '}
          <span className="relative inline-block px-2">
            <Image
              src="/images/home/stories-circle.svg"
              alt=""
              width={313}
              height={108}
              className="pointer-events-none absolute top-1/2 left-1/2 h-16 w-45 max-w-none -translate-x-1/2 -translate-y-1/2 min-[1200px]:h-27 min-[1200px]:w-78.25"
            />
            <span className="relative">stories</span>
          </span>{' '}
          find their readers.
        </h1>
        <p className="mx-auto mt-4 max-w-[87.6rem] text-center text-[1.6rem] leading-6 text-[#999] min-[1200px]:mt-2 min-[1200px]:text-[2rem] min-[1200px]:leading-7.75">
          Tha Short of It (TSOI) connects short story writers, active readers, and the film and TV industry.
        </p>

        <form
          className="mx-auto mt-8 flex h-16 w-full max-w-[64.6rem] items-center rounded-full bg-white pr-[0.6rem] pl-[2.4rem] min-[1200px]:mt-7.75 min-[1200px]:h-[7.6rem] min-[1200px]:pl-7.5"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="story-search" className="sr-only">
            Search stories, writers or genres
          </label>
          <input
            id="story-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search stories, writers or genres"
            className="h-full min-w-0 flex-1 bg-transparent text-[1.8rem] text-black outline-none placeholder:text-black min-[1200px]:text-[2rem] min-[1200px]:leading-7.75"
          />
          <button
            type="submit"
            aria-label="Search"
            className="inline-flex size-13 shrink-0 items-center justify-center rounded-full bg-brand min-[1200px]:h-[6.035rem] min-[1200px]:w-16"
          >
            <Image src="/icons/home/search.svg" alt="" width={21} height={21} className="size-[2.088rem]" />
          </button>
        </form>

        <div className="mt-10 flex items-center gap-4 min-[1200px]:mt-[7.6rem]">
          <p className="hidden shrink-0 text-[2.2rem] leading-6.5 font-semibold text-[#a3a3a3] min-[1200px]:block">
            Browse by genre:
          </p>
          <OverlayScroll className="min-w-0 flex-1 pb-1" options={{ overflow: { x: 'scroll', y: 'hidden' } }}>
            <div className="flex items-center gap-3">
              {genres.map((item) => {
                const active = item === genre;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setGenre(item)}
                    className={`inline-flex h-[4.2rem] shrink-0 items-center justify-center rounded-full border-[0.1193rem] px-[2rem] text-[1.8rem] leading-[2.5rem] font-medium ${
                      active ? 'border-brand bg-brand text-white' : 'border-[#a3a3a3] bg-transparent text-white'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
              <button
                type="button"
                className="inline-flex h-10.5 w-45 shrink-0 items-center justify-center gap-3.25 rounded-full border-[0.1193rem] border-brand bg-black px-5 text-[2rem] leading-6.5 font-medium text-brand"
              >
                All Genres
                <Image
                  src="/icons/home/genre-arrow.svg"
                  alt=""
                  width={14}
                  height={26}
                  className="h-[1.4rem] w-6.5 -rotate-90 -scale-y-100"
                />
              </button>
            </div>
          </OverlayScroll>
        </div>
      </div>
    </section>
  );
}
