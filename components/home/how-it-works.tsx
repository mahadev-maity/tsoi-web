import type { AudiencePoint } from '@/lib/site/home-content';
import { audiences } from '@/lib/site/home-content';
import Image from 'next/image';
import Link from 'next/link';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works">
      <div aria-hidden className="how-it-works__glow how-it-works__glow--one" />
      <div aria-hidden className="how-it-works__glow how-it-works__glow--two" />
      <div aria-hidden className="how-it-works__glow how-it-works__glow--three" />

      <div className="home-container how-it-works__inner">
        <h2 className="home-section-title">
          How TSOI Works
        </h2>
        <p className="how-it-works__description">
          Whether you come to read, showcase, or discover, TSOI is your home for short stories.
        </p>

        <div className="how-it-works__audiences">
          {audiences.map((audience) => (
            <article
              id={audience.id}
              key={audience.id}
              className={`how-it-works__audience${audience.imageSide === 'right' ? ' how-it-works__audience--image-right' : ''}`}
            >
              <figure className={audience.imageSide === 'right' ? 'how-it-works__figure--right' : undefined}>
                <Image
                  src={audience.image}
                  alt={audience.imageAlt}
                  width={802}
                  height={575}
                  className="how-it-works__image"
                />
              </figure>
              <div>
                <p className="how-it-works__badge">
                  {audience.badge}
                </p>
                <h3 className="how-it-works__audience-title">{audience.title}</h3>
                <ul className="how-it-works__points">
                  {audience.points.map((point: AudiencePoint) => (
                    <li key={point.text} className="how-it-works__point">
                      <Image src="/icons/home/pencil.svg" alt="" width={25} height={25} className="how-it-works__pencil" />
                      <p className={`how-it-works__point-text${point.wraps ? ' how-it-works__point-text--wraps' : ''}`}>
                        {point.text}
                      </p>
                    </li>
                  ))}
                </ul>
                <Link
                  href={audience.href}
                  className="how-it-works__action"
                >
                  {audience.action}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
