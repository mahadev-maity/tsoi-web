import Image from 'next/image';
import Link from 'next/link';
import { StoryArt } from '@/components/story-details/story-art';
import type { RelatedStory } from '@/lib/story-details/data';

export function RelatedStoryCard({ story }: { story: RelatedStory }) {
  const pencilsSrc = `/icons/story-details/rating-${story.rating.replace('.', '-')}.svg`;

  return (
    <article className="related-card">
      <StoryArt cover={story.cover} variant="card" />
      <span className="related-card__genre">{story.genre}</span>
      <div className="related-card__body">
        <h3 className="related-card__title">
          <Link href="/story-details" className="related-card__link">
            {story.title}
          </Link>
        </h3>
        <hr className="related-card__line" />
        <p className="related-card__author">by {story.author}</p>
        <div className="related-card__footer">
          <Image src={pencilsSrc} alt="" width={76} height={13} className="related-card__pencils" />
          <p className="related-card__rating">
            <span className="sr-only">Rated </span>
            {story.rating}
          </p>
          <p className="related-card__read-time">{story.readTime}</p>
        </div>
      </div>
    </article>
  );
}
