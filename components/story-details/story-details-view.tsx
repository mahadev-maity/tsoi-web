import Image from 'next/image';
import Link from 'next/link';
import { RelatedStoryCard } from '@/components/story-details/related-story-card';
import { StoryArt } from '@/components/story-details/story-art';
import { relatedStories, storyDetail, storyWriter } from '@/lib/story-details/data';

type InfoCell = { label: string; value: string; icon: string; width: number; height: number };

const infoColumns: readonly (readonly InfoCell[])[] = [
  [
    { label: 'Genre', value: storyDetail.primaryGenre, icon: 'genre', width: 41, height: 29 },
    { label: 'Word Count', value: storyDetail.wordCount, icon: 'word-count', width: 26, height: 29 },
  ],
  [
    { label: 'Subgenre', value: storyDetail.subgenre, icon: 'subgenre', width: 32, height: 29 },
    { label: 'Reading Time', value: storyDetail.readingTime, icon: 'reading-time', width: 29, height: 29 },
  ],
  [
    { label: 'Language', value: storyDetail.language, icon: 'language', width: 29, height: 29 },
    { label: 'Audience', value: storyDetail.audience, icon: 'audience', width: 46, height: 29 },
  ],
];

export function StoryDetailsView() {
  const ratingKey = storyDetail.rating.replace('.', '-');
  // Figma ships a dedicated large asset for 4.8; other ratings scale the card asset.
  const pencilsSrc =
    storyDetail.rating === '4.8'
      ? '/icons/story-details/rating-hero-4-8.svg'
      : `/icons/story-details/rating-${ratingKey}.svg`;

  return (
    <div className="story-page">
      <div className="story-crumbs">
        <nav aria-label="Breadcrumb" className="story-crumbs__inner">
          <ol className="story-crumbs__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden className="story-crumbs__slash">
              /
            </li>
            <li>
              <Link href="/discover-stories">Discover Stories</Link>
            </li>
            <li aria-hidden className="story-crumbs__slash">
              /
            </li>
            <li aria-current="page" className="story-crumbs__current">
              {storyDetail.title}
            </li>
          </ol>
        </nav>
      </div>

      <article className="story-summary">
        <StoryArt cover={storyDetail.cover} variant="hero" priority />

        <div className="story-summary__main">
          <header className="story-summary__header">
            <div>
              <p className="story-summary__genre">{storyDetail.genre}</p>
              <h1 className="story-summary__title">{storyDetail.title}</h1>
              <p className="story-summary__author">
                by <strong>{storyDetail.author}</strong>
              </p>
            </div>
            <div className="story-summary__rating">
              <Image src={pencilsSrc} alt="" width={114} height={19} className="story-summary__pencils" />
              <p>
                <strong>{storyDetail.rating}</strong> out of 5
                <span aria-hidden className="story-summary__rating-divider">
                  |
                </span>
                {storyDetail.ratingCount} ratings
              </p>
            </div>
          </header>

          <div className="story-info">
            {infoColumns.map((column) => (
              <ul key={column[0].label} className="story-info__col">
                {column.map((cell) => (
                  <li key={cell.label} className="story-info__cell">
                    <Image
                      src={`/icons/story-details/${cell.icon}.svg`}
                      alt=""
                      width={cell.width}
                      height={cell.height}
                      className="story-info__icon"
                    />
                    <span className="story-info__label">{cell.label}</span>
                    <span className="story-info__value">{cell.value}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <section className="story-about" aria-labelledby="story-about-title">
            <h2 className="story-about__title" id="story-about-title">
              About the Story
            </h2>
            <p className="story-about__text">{storyDetail.about}</p>
          </section>

          <div className="story-themes">
            <h2 className="story-themes__title">Themes</h2>
            <ul className="story-themes__list">
              {storyDetail.themes.map((theme) => (
                <li key={theme} className="story-themes__tag">
                  {theme}
                </li>
              ))}
            </ul>
          </div>

          <div className="story-access">
            <section className="story-access__card" aria-labelledby="story-free-title">
              <h2 className="story-access__title" id="story-free-title">
                Free Preview
              </h2>
              <p className="story-access__text story-access__text--free">No registration required.</p>
              <button type="button" className="story-access__cta story-access__cta--dark">
                Read Free Preview
              </button>
            </section>

            <section className="story-access__card story-access__card--brand" aria-labelledby="story-full-title">
              <h2 className="story-access__title" id="story-full-title">
                Read Full Story
              </h2>
              <p className="story-access__text story-access__text--full">
                <strong>Sign up</strong> or <strong>log in</strong> to unlock the full story (subject to your reading
                credits)
              </p>
              <Link href="/login" className="story-access__cta story-access__cta--brand">
                Read Full Story
              </Link>
            </section>
          </div>
        </div>
      </article>

      <section className="story-writer" aria-labelledby="story-writer-title">
        <h2 className="story-section-title" id="story-writer-title">
          About the Writer
        </h2>
        <div className="story-writer__card">
          <span aria-hidden className="story-writer__avatar">
            {storyWriter.initials}
          </span>
          <span aria-hidden className="story-writer__rule" />
          <div className="story-writer__info">
            <h3 className="story-writer__name">{storyWriter.name}</h3>
            <p className="story-writer__country">
              <Image src="/icons/story-details/location.svg" alt="" width={11} height={14} />
              {storyWriter.country}
            </p>
            <p className="story-writer__genres">
              Primary Genres: <strong>{storyWriter.genres.join(' · ')}</strong>
            </p>
            <hr className="story-writer__line" />
            <p className="story-writer__bio">{storyWriter.bio}</p>
            <Link href="/writer-details" className="story-writer__cta">
              View Writer Profile
            </Link>
          </div>
        </div>
      </section>

      <section className="story-related" aria-labelledby="story-related-title">
        <h2 className="story-section-title" id="story-related-title">
          More Stories by {storyWriter.name}
        </h2>
        <div className="story-related__list">
          {relatedStories.map((story) => (
            <RelatedStoryCard key={story.title} story={story} />
          ))}
        </div>
        <Link href="/discover-stories" className="story-related__cta">
          View All Stories by this Writer
        </Link>
      </section>
    </div>
  );
}
