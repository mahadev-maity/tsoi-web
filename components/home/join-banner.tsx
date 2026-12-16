import { pageContainer } from '@/lib/site/layout';
import Image from 'next/image';
import Link from 'next/link';

export function JoinBanner() {
  return (
    <section className="join-banner">
      <div className={pageContainer}>
        <div className="join-banner__card">
          <div className="join-banner__side join-banner__side--join">
            <h2 className="join-banner__title">
              We’ve got a story to tell.
            </h2>
            <p className="join-banner__description">
              Ready to join the story?
            </p>
            <div className="join-banner__actions">
              <Link href="/login" className="join-banner__pill join-banner__pill--brand">
                Join Now
              </Link>
              <Link href="/login" className="join-banner__pill join-banner__pill--outline">
                Sign In
              </Link>
            </div>
          </div>
          <div className="join-banner__side join-banner__side--app">
            <h2 className="join-banner__title">
              Also available on
            </h2>
            <p className="join-banner__description">
              Download our Mobile app to make life easier
            </p>
            <div className="join-banner__stores">
              <Link
                href="/#app-store"
                className="join-banner__store join-banner__store--apple"
              >
                <Image src="/icons/home/apple.svg" alt="" width={22} height={25} className="join-banner__apple-icon" />
                <Image src="/icons/home/app-store-label.svg" alt="App Store" width={90} height={18} className="join-banner__apple-label" />
              </Link>
              <Link
                href="/#google-play"
                className="join-banner__store join-banner__store--google"
              >
                <Image src="/icons/home/google-play.svg" alt="" width={22} height={26} className="join-banner__google-icon" />
                <Image
                  src="/icons/home/google-play-label.svg"
                  alt="Google Play"
                  width={100}
                  height={19}
                  className="join-banner__google-label"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
