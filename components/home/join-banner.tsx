import { pageContainer } from '@/lib/site/layout';
import Image from 'next/image';
import Link from 'next/link';

const pill = 'inline-flex h-[4.6rem] items-center justify-center rounded-full px-[2.5rem] text-[2rem] leading-[2.6rem] font-medium';

export function JoinBanner() {
  return (
    <section className="relative z-10 -mb-32.5 bg-transparent">
      <div className={pageContainer}>
        <div className="mx-auto grid max-w-[135.8rem] gap-8 rounded-[4rem] bg-black px-8 py-12 text-white min-[1200px]:h-82.75 min-[1200px]:grid-cols-2 min-[1200px]:items-center min-[1200px]:px-0">
          <div className="text-center">
            <h2 className="text-[3.2rem] leading-10 font-semibold min-[1200px]:text-[4rem] min-[1200px]:leading-11.25">
              We’ve got a story to tell.
            </h2>
            <p className="mt-4 text-[1.8rem] leading-6.5 min-[1200px]:text-[2.2rem] min-[1200px]:leading-7.5">
              Ready to join the story?
            </p>
            <div className="mt-8 flex items-center justify-center gap-[1.2rem]">
              <Link href="/login" className={`${pill} bg-brand text-white`}>
                Join Now
              </Link>
              <Link href="/login" className={`${pill} border border-white text-white`}>
                Sign In
              </Link>
            </div>
          </div>
          <div className="text-center min-[1200px]:border-l min-[1200px]:border-white/40">
            <h2 className="text-[3.2rem] leading-10 font-semibold min-[1200px]:text-[4rem] min-[1200px]:leading-11.25">
              Also available on
            </h2>
            <p className="mt-4 text-[1.8rem] leading-6.5 min-[1200px]:text-[2.2rem] min-[1200px]:leading-7.5">
              Download our Mobile app to make life easier
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#app-store"
                className="inline-flex h-[4.6rem] w-[18.25rem] items-center justify-center gap-3 rounded-full border border-white"
              >
                <Image src="/icons/home/apple.svg" alt="" width={22} height={25} className="h-[2.55rem] w-auto" />
                <Image src="/icons/home/app-store-label.svg" alt="App Store" width={90} height={18} className="h-[1.82rem] w-auto" />
              </Link>
              <Link
                href="/#google-play"
                className="inline-flex h-[4.6rem] w-47 items-center justify-center gap-3 rounded-full bg-white"
              >
                <Image src="/icons/home/google-play.svg" alt="" width={22} height={26} className="h-[2.58rem] w-auto" />
                <Image
                  src="/icons/home/google-play-label.svg"
                  alt="Google Play"
                  width={100}
                  height={19}
                  className="h-[1.89rem] w-auto"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
