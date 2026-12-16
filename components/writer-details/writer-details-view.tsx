import Image from 'next/image';
import Link from 'next/link';
import { StoryCard } from '@/components/story/story-card';
import { writerProfile, writerStories } from '@/lib/writer-details/data';

export function WriterDetailsView() {
  return (
    <div className="writer-page">
      <div className="writer-crumbs">
        <nav aria-label="Breadcrumb" className="writer-crumbs__inner">
          <ol className="writer-crumbs__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden className="writer-crumbs__slash">
              /
            </li>
            <li>
              <Link href="/discover-stories">Discover Stories</Link>
            </li>
            <li aria-hidden className="writer-crumbs__slash">
              /
            </li>
            <li aria-current="page" className="writer-crumbs__current">
              {writerProfile.name}
            </li>
          </ol>
        </nav>
      </div>

      <section className="writer-profile" aria-labelledby="writer-name">
        <span aria-hidden className="writer-profile__avatar">
          {writerProfile.initials}
        </span>

        <div className="writer-profile__main">
          <h1 className="writer-profile__name" id="writer-name">
            {writerProfile.name}
          </h1>
          <p className="writer-profile__country">
            <Image src="/icons/writer-details/location.svg" alt="" width={13} height={16.5455} />
            {writerProfile.country}
          </p>

          <h2 className="writer-profile__genres-label">Primary Genres</h2>
          <ul className="writer-profile__genres">
            {writerProfile.primaryGenres.map((genre) => (
              <li key={genre.label} className="writer-profile__genre">
                <Image
                  src={`/icons/writer-details/genre-${genre.icon}.svg`}
                  alt=""
                  width={genre.width}
                  height={genre.height}
                />
                <span>{genre.label}</span>
              </li>
            ))}
          </ul>

          <hr className="writer-profile__line" />

          <h2 className="writer-profile__about-title">About the Writer</h2>
          <p className="writer-profile__bio">{writerProfile.bio}</p>

          <hr className="writer-profile__line writer-profile__line--bottom" />

          <Link href="#writer-stories" className="writer-profile__count">
            <Image src="/icons/writer-details/short-stories.svg" alt="" width={28.125} height={21.5069} />
            {writerProfile.storyCount} Short Stories
          </Link>
        </div>
      </section>

      <section className="writer-stories" id="writer-stories" aria-labelledby="writer-stories-title">
        <h2 className="writer-stories__title" id="writer-stories-title">
          Other original short stories by {writerProfile.name}
        </h2>
        <p className="writer-stories__subtitle">Explore original short stories by {writerProfile.name}.</p>

        <div className="writer-stories__list">
          {writerStories.map((story) => (
            <StoryCard key={story.title} story={story} />
          ))}
        </div>
      </section>
    </div>
  );
}
