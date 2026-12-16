import { chatterComments } from '@/lib/site/home-content';
import Image from 'next/image';
import Link from 'next/link';

const frameImage = '/images/home/pencil-frame.png';

/** Pencil rails around the comment card (positions live in `home.scss`). */
const pencilFrames = [
  'top-start',
  'top-end',
  'bottom-start',
  'bottom-end',
  'start-top',
  'start-bottom',
  'end-top',
  'end-bottom',
] as const;

export function ChatterBox() {
  return (
    <section id="chatter" className="chatter-box">
      <div aria-hidden className="chatter-box__background">
        <div className="chatter-box__layer chatter-box__layer--photo">
          <Image
            src="/images/home/chatter-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="chatter-box__layer-image"
          />
          <div className="chatter-box__shade" />
        </div>
        <div className="chatter-box__layer chatter-box__layer--backdrop">
          <div className="chatter-box__backdrop-crop">
            <Image
              src="/images/home/chatter-backdrop.png"
              alt=""
              width={2048}
              height={768}
              className="chatter-box__backdrop-image"
            />
          </div>
        </div>
        <div className="chatter-box__bubbles">
          <Image
            src="/images/home/chatter-bubbles.png"
            alt=""
            width={1536}
            height={1024}
            className="chatter-box__bubbles-image"
          />
        </div>
      </div>

      <div className="home-container chatter-box__inner">
        <div className="chatter-box__copy">
          <h2 className="chatter-box__title">The Story Doesn&apos;t End on the Last Page.</h2>
          <p className="chatter-box__subtitle">Welcome to Chatter Box.</p>
          <div className="chatter-box__description">
            <p>Every short story gets its own focused conversation.</p>
            <p>Build fandom. Discuss what moved you. Challenged you. Stuck with you.</p>
            <p>In the Chatter Box it&apos;s all about the story.</p>
          </div>
          <Link href="/login" className="chatter-box__action">
            Join the Conversation
          </Link>
        </div>

        <div className="chatter-box__card-wrap">
          {pencilFrames.map((position) => (
            <span
              key={position}
              aria-hidden
              className={`chatter-box__frame chatter-box__frame--${position}`}
            >
              <Image
                src={frameImage}
                alt=""
                width={1024}
                height={435}
                className="chatter-box__frame-image"
              />
            </span>
          ))}

          <div className="chatter-box__card">
            <div className="chatter-box__story">
              <Image
                src="/images/home/chatter-cover.png"
                alt=""
                width={95}
                height={107}
                className="chatter-box__cover"
              />
              <div className="chatter-box__story-copy">
                <p className="chatter-box__genre">Sci-Fi / Thriller</p>
                <h3 className="chatter-box__story-title">Inception</h3>
                <p className="chatter-box__author">
                  by <span className="chatter-box__author-name">Christopher Nolan</span>
                </p>
              </div>
            </div>
            <div className="chatter-box__divider" />
            <Image
              src="/icons/home/chatter-rules.svg"
              alt=""
              aria-hidden
              width={621}
              height={471}
              className="chatter-box__rules"
            />
            <ul className="chatter-box__comments">
              {chatterComments.map((comment) => (
                <li key={comment.name} className="chatter-box__comment">
                  <Image
                    src={comment.avatar}
                    alt=""
                    width={56}
                    height={56}
                    className="chatter-box__avatar"
                  />
                  <div className="chatter-box__comment-copy">
                    <p className="chatter-box__comment-name">{comment.name}</p>
                    <p className="chatter-box__comment-quote">&quot;{comment.quote}&quot;</p>
                  </div>
                  <p className="chatter-box__likes">
                    <Image
                      src="/icons/home/heart.svg"
                      alt=""
                      width={13}
                      height={12}
                      className="chatter-box__heart"
                    />
                    12
                  </p>
                </li>
              ))}
            </ul>
            <div className="chatter-box__card-action">
              <Link href="/login" className="chatter-box__card-action-button">
                Sign in to join the conversation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
