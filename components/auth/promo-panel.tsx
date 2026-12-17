import Link from "next/link";
import Image from "next/image";

export type LoginType = "writer" | "reader" | "buyer";

/* Left-panel copy per login type (Figma frames 01/02/03-Slider-Login). */
const slides: Record<
  LoginType,
  {
    label: string;
    headline: string;
    subline: string;
    photo: string;
    badge: string;
    badgeWidth: number;
  }
> = {
  writer: {
    label: "For Writers",
    headline: "Showcase Your Stories.",
    subline: "Retain copyright, grow your audience, earn royalties.",
    photo: "/images/login/photo-writers-hero.jpg",
    badge: "/images/login/badge-writers.svg",
    badgeWidth: 202,
  },
  reader: {
    label: "For Readers",
    headline: "Discover Short Stories.",
    subline:
      "Explore human-led stories, curated collections, and fresh voices across your favorite genres.",
    photo: "/images/login/photo-readers.jpg",
    badge: "/images/login/badge-writers.svg",
    badgeWidth: 202,
  },
  buyer: {
    label: "For Industry Buyers",
    headline: "Find Your Next Great Story.",
    subline: "Find the next big film or TV adaptation.",
    photo: "/images/login/photo-buyer.jpg",
    badge: "/images/login/badge-buyer.svg",
    badgeWidth: 287,
  },
};

/* Slider dots — one per login type; clicking one rewrites ?type=. */
const dots: LoginType[] = ["writer", "reader", "buyer"];

const features = [
  {
    icon: "/images/login/icon-writers.svg",
    iconWidth: 86,
    iconHeight: 86,
    lead: "Writers",
    rest: " showcase short stories.",
  },
  {
    icon: "/images/login/icon-readers.svg",
    iconWidth: 89,
    iconHeight: 81,
    lead: "Readers",
    rest: " champion short stories",
  },
  {
    icon: "/images/login/icon-industry.svg",
    iconWidth: 78,
    iconHeight: 81,
    lead: "Industry Buyers",
    rest: "  find short stories.",
  },
] as const;

export function PromoPanel({ type }: { type: LoginType }) {
  const slide = slides[type];

  return (
    <section
      className="auth-promo"
      data-type={type}
      aria-label={`Tha Short of It for ${type}s`}
    >
      <span className="auth-promo__photo">
        <Image src={slide.photo} alt="" fill preload sizes="60vw" />
      </span>
      <span
        className="auth-promo__scrim auth-promo__scrim--base"
        aria-hidden="true"
      />
      <span
        className="auth-promo__scrim auth-promo__scrim--top"
        aria-hidden="true"
      />
      <span
        className="auth-promo__scrim auth-promo__scrim--mid"
        aria-hidden="true"
      />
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
            <span className="auth-promo__wordmark-tagline">
              We’ve got a story to tell.
            </span>
          </span>
        </div>

        <div className="auth-promo__copy">
          <span className="auth-promo__badge">
            <Image
              src={slide.badge}
              alt=""
              width={slide.badgeWidth}
              height={70}
              unoptimized
            />
            <span className="auth-promo__badge-label">{slide.label}</span>
          </span>

          <p className="auth-promo__headline">{slide.headline}</p>
          <p className="auth-promo__subline">{slide.subline}</p>

          <span className="auth-promo__dots">
            {dots.map((dotType) => (
              <Link
                key={dotType}
                href={`/login?type=${dotType}`}
                replace
                className={`auth-promo__dot${type === dotType ? " auth-promo__dot--active" : ""}`}
                aria-label={`Show the ${dotType} login`}
                aria-current={type === dotType ? "true" : undefined}
              />
            ))}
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
