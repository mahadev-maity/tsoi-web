import { valueCards } from '@/lib/site/home-content';
import { pageContainer } from '@/lib/site/layout';
import Image from 'next/image';

export function TsoiValues() {
  return (
    <section className="bg-white py-25">
      <div className={pageContainer}>
        <h2 className="text-center text-[4.2rem] leading-12.5 font-semibold tracking-[-0.08rem] min-[768px]:text-[6.4rem] min-[768px]:leading-18 min-[1200px]:text-[8.6rem] min-[1200px]:leading-22.25 min-[1200px]:tracking-[-0.172rem]">
          TSOI Values
        </h2>
        <p className="mx-auto mt-6 max-w-[69.6rem] text-center text-[1.8rem] leading-7 text-[#595959] min-[1200px]:text-[2rem] min-[1200px]:leading-7.75">
          The way we connect great stories with the people who value them matters.
        </p>

        <div className="mt-[8.7rem] grid gap-8 min-[1200px]:grid-cols-3 min-[1200px]:gap-[4.8rem]">
          {valueCards.map((card) => (
            <article
              key={card.number}
              className={`relative h-auto overflow-hidden rounded-[2rem] p-[4.3rem] text-white min-[1200px]:h-[60rem] ${
                card.tone === 'brand' ? 'bg-brand' : 'bg-black'
              }`}
            >
              <p
                aria-hidden
                className={`pointer-events-none absolute text-[12rem] leading-none font-semibold min-[1200px]:text-[20rem] ${card.numberClass}`}
              >
                {card.number}
              </p>
              <h3
                className={`relative text-[3rem] leading-[4rem] font-semibold ${
                  'titleClass' in card ? card.titleClass : ''
                }`}
              >
                {card.title}
              </h3>
              <ul className="relative mt-12.5">
                {card.items.map((item) => (
                  <li key={item} className="border-t border-white/30 py-4 first:border-t-0">
                    <p className="flex items-start gap-5 text-[1.8rem] leading-6.25 font-medium">
                      <Image
                        src={card.tone === 'brand' ? '/icons/home/pencil-on-brand.svg' : '/icons/home/pencil-light.svg'}
                        alt=""
                        width={20}
                        height={20}
                        className="mt-0.5 size-5 shrink-0"
                      />
                      <span>{item}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
