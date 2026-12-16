import Image from 'next/image';
import type { StoryCover } from '@/lib/discover/stories';

const SPRITE_SRC = '/images/home/story-wave.png';
const POSTER_SRC = '/images/home/story-cover-5.png';

type StoryArtProps = {
  cover: StoryCover;
  /** `hero` is the large cover beside the story summary; `card` is a related-story tile. */
  variant: 'hero' | 'card';
  priority?: boolean;
};

/** Story cover artwork: a crop of the shared cover sprite sheet, or a full poster. */
export function StoryArt({ cover, variant, priority = false }: StoryArtProps) {
  return (
    <figure className={`story-art story-art--${variant} story-art--${cover}`}>
      {cover === 'poster' ? (
        <Image src={POSTER_SRC} alt="" width={1024} height={342} sizes="32rem" className="story-art__poster" />
      ) : (
        <span className="story-art__layer">
          <Image
            src={SPRITE_SRC}
            alt=""
            width={2172}
            height={724}
            sizes="1520px"
            priority={priority}
            className="story-art__sprite"
          />
        </span>
      )}
    </figure>
  );
}
