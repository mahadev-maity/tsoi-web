'use client';

import { OverlayScroll } from '@/components/ui/overlay-scroll';
import type { TrendingStory } from '@/lib/site/home-content';
import { trendingStories } from '@/lib/site/home-content';
import { pageContainer } from '@/lib/site/layout';
import type { OverlayScrollbarsComponentRef } from 'overlayscrollbars-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

function StoryCard({ story }: { story: TrendingStory }) {
  return (
    <article className="relative h-[47.05rem] w-[32.06rem] shrink-0 overflow-hidden rounded-[2rem] bg-[#051023] text-white">
      <div className="relative h-[32.94rem] overflow-hidden">
        {'cover' in story.cover ? (
          <Image
            src={story.cover.src}
            alt=""
            width={1024}
            height={342}
            className="absolute inset-0 h-full w-full object-cover object-bottom"
          />
        ) : (
          <Image
            src={story.cover.src}
            alt=""
            width={2172}
            height={724}
            className="absolute max-w-none"
            style={{
              height: '141.96%',
              width: story.cover.width,
              left: story.cover.left,
              top: story.cover.top,
              maxWidth: 'none',
            }}
          />
        )}
        <p className="absolute top-[1.67rem] left-[1.9rem] inline-flex h-[2.46rem] items-center rounded-full border-[0.0685rem] border-white/45 px-[1.7rem] text-[1.196rem] leading-none font-bold">
          {story.genre}
        </p>
      </div>
      <div className="px-[1.9rem] pt-5.25">
        <h3 className="text-[2.8rem] leading-[3.76rem] font-bold">{story.title}</h3>
        <p className="mt-[2.8rem] text-[1.8rem] leading-[1.4rem] font-medium">by {story.author}</p>
        <div className="mt-[1.2rem] h-px w-49 bg-white/40" />
        <div className="mt-[1.4rem] flex items-center justify-between">
          <p className="flex items-center gap-[1.2rem] text-[1.276rem] leading-[1.4rem] font-medium">
            <Image src="/icons/home/pencils.svg" alt="" width={76} height={13} className="h-[1.266rem] w-[7.6rem]" />
            {story.rating}
          </p>
          <p className="text-[1.276rem] leading-[1.4rem] font-medium">{story.readTime}</p>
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
    <section id="stories" className="relative scroll-mt-35 bg-white pt-25 pb-25 min-[1200px]:pb-[4.6rem]">
      <div className={pageContainer}>
        <h2 className="text-center text-[4.2rem] leading-12.5 font-semibold tracking-[-0.08rem] min-[768px]:text-[6.4rem] min-[768px]:leading-18 min-[1200px]:text-[8.6rem] min-[1200px]:leading-22.25 min-[1200px]:tracking-[-0.172rem]">
          Trending Stories
        </h2>
        <p className="mt-4 text-center text-[1.8rem] leading-6.5 text-[#595959] min-[1200px]:mt-[2.4rem] min-[1200px]:text-[2rem] min-[1200px]:leading-7.75">
          Most read by the TSOI community this month.
        </p>
      </div>

      <div className="relative mt-17.5">
        <button
          type="button"
          aria-label="Previous stories"
          onClick={() => scrollByCard(-1)}
          className="absolute top-1/2 left-5 z-10 hidden size-17.5 -translate-y-1/2 min-[1200px]:block"
        >
          <Image
            src="/icons/home/carousel-next.svg"
            alt=""
            width={70}
            height={70}
            className="size-17.5 max-w-none -scale-x-100"
          />
        </button>
        <OverlayScroll
          ref={scroller}
          className={pageContainer}
          options={{ overflow: { x: 'scroll', y: 'hidden' } }}
        >
          <div className="flex gap-5">
            {trendingStories.map((story) => (
              <StoryCard key={story.title} story={story} />
            ))}
          </div>
        </OverlayScroll>
        <button
          type="button"
          aria-label="Next stories"
          onClick={() => scrollByCard(1)}
          className="absolute top-1/2 right-5 z-10 hidden size-17.5 -translate-y-1/2 min-[1200px]:block"
        >
          <Image src="/icons/home/carousel-next.svg" alt="" width={70} height={70} className="size-17.5 max-w-none" />
        </button>
      </div>

      <div className="mt-17.5 flex justify-center">
        <Link
          href="/#stories"
          className="inline-flex h-13.75 w-[19.9rem] items-center justify-center rounded-full bg-brand text-[2rem] leading-6.5 font-medium text-white"
        >
          View all stories
        </Link>
      </div>
    </section>
  );
}
