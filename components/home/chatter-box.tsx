import { chatterComments } from '@/lib/site/home-content';
import Image from 'next/image';
import Link from 'next/link';

export function ChatterBox() {
  return (
    <section id="chatter" className="chatter-box">
      <div className="chatter-box__background">
        <Image src="/images/home/chatter-bg.png" alt="" fill className="chatter-box__background-image" sizes="100vw" />
        <div className="chatter-box__background-overlay" />
        <Image
          src="/images/home/chatter-bubbles.png"
          alt=""
          width={858}
          height={866}
          className="chatter-box__bubbles"
        />
      </div>

      <div className="home-container chatter-box__inner">
        <div className="chatter-box__copy">
          <h2 className="chatter-box__title">
            The Story Doesn&apos;t End on the Last Page.
          </h2>
          <p className="chatter-box__subtitle">
            Welcome to Chatter Box.
          </p>
          <div className="chatter-box__description">
            <p>Every short story gets its own focused conversation.</p>
            <p>Build fandom. Discuss what moved you. Challenged you. Stuck with you.</p>
            <p>In the Chatter Box it&apos;s all about the story.</p>
          </div>
          <Link
            href="/login"
            className="chatter-box__action"
          >
            Join the Conversation
          </Link>
        </div>

        <div className="chatter-box__card-wrap">
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="chatter-box__frame chatter-box__frame--top"
          />
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="chatter-box__frame chatter-box__frame--bottom"
          />
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="chatter-box__frame chatter-box__frame--left"
          />
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="chatter-box__frame chatter-box__frame--right"
          />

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
                <p className="chatter-box__genre">
                  Sci-Fi / Thriller
                </p>
                <h3 className="chatter-box__story-title">Inception</h3>
                <p className="chatter-box__author">
                  by <span className="chatter-box__author-name">Christopher Nolan</span>
                </p>
              </div>
            </div>
            <div className="chatter-box__divider" />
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
                    <p className="chatter-box__comment-quote">&ldquo;{comment.quote}&rdquo;</p>
                  </div>
                  <p className="chatter-box__likes">
                    <Image src="/icons/home/heart.svg" alt="" width={13} height={12} className="chatter-box__heart" />
                    12
                  </p>
                </li>
              ))}
            </ul>
            <div className="chatter-box__card-action">
              <Link
                href="/login"
                className="chatter-box__card-action-button"
              >
                Sign in to join the conversation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
