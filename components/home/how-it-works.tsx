import { audiences } from '@/lib/site/home-content';
import { pageContainer } from '@/lib/site/layout';
import Image from 'next/image';
import Link from 'next/link';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-35 overflow-hidden bg-white py-20 min-[1200px]:pt-25 min-[1200px]:pb-25">
      <div aria-hidden className="pointer-events-none absolute -left-25 top-0 size-195 rounded-full bg-brand/25 blur-[8rem]" />
      <div aria-hidden className="pointer-events-none absolute -right-30 top-175 size-200 rounded-full bg-brand/20 blur-[8rem]" />
      <div aria-hidden className="pointer-events-none absolute -left-30 top-[140rem] size-200 rounded-full bg-brand/20 blur-[8rem]" />

      <div className={`${pageContainer} relative`}>
        <h2 className="text-center text-[4.2rem] leading-12.5 font-semibold tracking-[-0.08rem] min-[768px]:text-[6.4rem] min-[768px]:leading-18 min-[1200px]:text-[8.6rem] min-[1200px]:leading-22.25 min-[1200px]:tracking-[-0.172rem]">
          How TSOI Works
        </h2>
        <p className="mx-auto mt-6 max-w-200.5 text-center text-[1.8rem] leading-7 text-[#595959] min-[1200px]:text-[2rem] min-[1200px]:leading-7.75">
          Whether you come to read, showcase, or discover, TSOI is your home for short stories.
        </p>

        <div className="mt-18 flex flex-col gap-27.5">
          {audiences.map((audience) => (
            <article
              id={audience.id}
              key={audience.id}
              className="grid scroll-mt-35 items-center gap-10 min-[1200px]:grid-cols-2 min-[1200px]:gap-30"
            >
              <figure className={audience.imageSide === 'right' ? 'min-[1200px]:order-2' : undefined}>
                <Image
                  src={audience.image}
                  alt={audience.imageAlt}
                  width={802}
                  height={575}
                  className="h-auto w-full rounded-[2rem] object-cover min-[1200px]:h-143.75"
                />
              </figure>
              <div>
                <p className="inline-flex h-9.25 items-center rounded-full bg-brand px-6.25 text-[1.5rem] leading-none tracking-[0.075rem] text-white uppercase">
                  {audience.badge}
                </p>
                <h3 className="mt-6 text-[3.2rem] leading-none font-bold min-[1200px]:text-[4.5rem]">{audience.title}</h3>
                <ul className="mt-8 flex flex-col gap-2.75">
                  {audience.points.map((point) => (
                    <li key={point} className="flex items-start gap-5.25">
                      <Image src="/icons/home/pencil.svg" alt="" width={25} height={25} className="mt-1 size-6.25 shrink-0" />
                      <p className="text-[1.8rem] leading-[3.3rem] font-normal">{point}</p>
                    </li>
                  ))}
                </ul>
                <Link
                  href={audience.href}
                  className="mt-8 inline-flex h-[4.6rem] items-center justify-center rounded-full bg-brand px-6.25 text-[2rem] leading-6.5 font-medium text-white"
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
