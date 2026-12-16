import { valueCards } from '@/lib/site/home-content';
import Image from 'next/image';

export function TsoiValues() {
  return (
    <section className="tsoi-values">
      <div className="home-container">
        <h2 className="home-section-title">
          TSOI Values
        </h2>
        <p className="tsoi-values__description">
          The way we connect great stories with the people who value them matters.
        </p>

        <div className="tsoi-values__cards">
          {valueCards.map((card) => (
            <article
              key={card.number}
              className={`tsoi-values__card${card.tone === 'brand' ? ' tsoi-values__card--brand' : ' tsoi-values__card--dark'}`}
            >
              <p
                aria-hidden
                className={`tsoi-values__number tsoi-values__number--${card.number}`}
              >
                {card.number}
              </p>
              <h3
                className={`tsoi-values__card-title${'titleClass' in card ? ' tsoi-values__card-title--offset' : ''}`}
              >
                {card.title}
              </h3>
              <ul className="tsoi-values__items">
                {card.items.map((item) => (
                  <li key={item} className="tsoi-values__item">
                    <p className="tsoi-values__item-text">
                      <Image
                        src={card.tone === 'brand' ? '/icons/home/pencil-on-brand.svg' : '/icons/home/pencil-light.svg'}
                        alt=""
                        width={20}
                        height={20}
                        className="tsoi-values__pencil"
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
