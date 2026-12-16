import Image from 'next/image';

const features = [
  {
    icon: '/images/login/icon-writers.svg',
    iconWidth: 86,
    iconHeight: 86,
    lead: 'Writers',
    rest: ' showcase short stories.',
  },
  {
    icon: '/images/login/icon-readers.svg',
    iconWidth: 89,
    iconHeight: 81,
    lead: 'Readers',
    rest: ' champion short stories',
  },
  {
    icon: '/images/login/icon-industry.svg',
    iconWidth: 78,
    iconHeight: 81,
    lead: 'Industry Buyers',
    rest: '  find short stories.',
  },
] as const;

export function PromoPanel() {
  return (
    <section className="auth-promo" aria-label="Tha Short of It for writers">
      <span className="auth-promo__photo">
        <Image
          src="/images/login/photo-writers-hero.jpg"
          alt=""
          fill
          preload
          sizes="60vw"
        />
      </span>
      <span className="auth-promo__scrim auth-promo__scrim--base" aria-hidden="true" />
      <span className="auth-promo__scrim auth-promo__scrim--top" aria-hidden="true" />
      <span className="auth-promo__scrim auth-promo__scrim--mid" aria-hidden="true" />
      <span className="auth-promo__shade" aria-hidden="true" />

      <div className="auth-promo__inner">
        <div className="auth-promo__brand">
          <span className="auth-promo__brand-glow" aria-hidden="true" />
          <Image
            className="auth-promo__logo"
            src="/images/login/logo-figma.png"
            alt="Tha Short of It"
            width={175}
            height={234}
            preload
            unoptimized
          />
          <span className="auth-promo__wordmark">
            <span className="auth-promo__wordmark-name">TSOI</span>
            <span className="auth-promo__wordmark-tagline">We’ve got a story to tell.</span>
          </span>
        </div>

        <div className="auth-promo__copy">
          <span className="auth-promo__badge">
            <Image
              src="/images/login/badge-writers.svg"
              alt=""
              width={202}
              height={70}
              unoptimized
            />
            <span className="auth-promo__badge-label">For Writers</span>
          </span>

          <p className="auth-promo__headline">Showcase Your Stories.</p>
          <p className="auth-promo__subline">
            Retain copyright, grow your audience, earn royalties.
          </p>

          <span className="auth-promo__dots" aria-hidden="true">
            <i className="auth-promo__dot auth-promo__dot--active" />
            <i className="auth-promo__dot" />
            <i className="auth-promo__dot" />
          </span>
        </div>

        <ul className="auth-promo__features">
          <li className="auth-feature auth-feature--1">
            <Image
              className="auth-feature__icon"
              src={features[0].icon}
              alt=""
              width={features[0].iconWidth}
              height={features[0].iconHeight}
              unoptimized
            />
            <p className="auth-feature__text">
              <span className="auth-feature__lead">{features[0].lead}</span>
              {features[0].rest}
            </p>
          </li>
          <li className="auth-feature auth-feature--2">
            <Image
              className="auth-feature__icon"
              src={features[1].icon}
              alt=""
              width={features[1].iconWidth}
              height={features[1].iconHeight}
              unoptimized
            />
            <p className="auth-feature__text">
              <span className="auth-feature__lead">{features[1].lead}</span>
              {features[1].rest}
            </p>
          </li>
          <li className="auth-feature auth-feature--3">
            <Image
              className="auth-feature__icon"
              src={features[2].icon}
              alt=""
              width={features[2].iconWidth}
              height={features[2].iconHeight}
              unoptimized
            />
            <p className="auth-feature__text">
              <span className="auth-feature__lead">{features[2].lead}</span>
              {features[2].rest}
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
