import Image from 'next/image';
import Link from 'next/link';
import type { DiscoverStory, StoryCover } from '@/lib/discover/stories';

const SPRITE_SRC = '/images/home/story-wave.png';
const POSTER_SRC = '/images/home/story-cover-5.png';

function StoryCoverArt({ cover }: { cover: StoryCover }) {
  return (
    <figure className={`story-card__cover story-card__cover--${cover}`}>
      {cover === 'poster' ? (
        <Image src={POSTER_SRC} alt="" width={1024} height={342} sizes="24rem" className="story-card__poster" />
      ) : (
        <span className="story-card__layer">
          <Image src={SPRITE_SRC} alt="" width={2172} height={724} sizes="1520px" className="story-card__sprite" />
        </span>
      )}
    </figure>
  );
}

export function StoryCard({ story }: { story: DiscoverStory }) {
  const pencilsSrc = `/icons/discover/pencils-${story.rating.replace('.', '-')}.svg`;

  return (
    <article className="story-card">
      <StoryCoverArt cover={story.cover} />
      <div className="story-card__body">
        <div className="story-card__top">
          <span className="story-card__genre">{story.genre}</span>
          <p className="story-card__meta">
            <span>{story.language}</span>
            <span aria-hidden className="story-card__dot" />
            <span>{story.audience}</span>
          </p>
        </div>

        <h3 className="story-card__title">{story.title}</h3>

        <div className="story-card__byline">
          <p className="story-card__author">
            by <strong>{story.author}</strong>
          </p>
          <span aria-hidden className="story-card__separator" />
          <Image
            src={pencilsSrc}
            alt=""
            width={95}
            height={16}
            className="story-card__pencils"
          />
          <p className="story-card__rating">
            <span className="sr-only">Rated </span>
            {story.rating}
          </p>
        </div>

        <hr className="story-card__line" />

        <p className="story-card__description">
          {story.description}{' '}
          <button type="button" className="story-card__more">
            Read More
          </button>
        </p>

        <div className="story-card__footer">
          <Link href="/story-details" className="story-card__cta">
            View Story
          </Link>
          <p className="story-card__read-time">
            <Image src="/icons/discover/clock.svg" alt="" width={19} height={19} />
            {story.readTime}
          </p>
        </div>
      </div>
    </article>
  );
}
