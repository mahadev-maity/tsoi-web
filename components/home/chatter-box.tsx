import { chatterComments } from '@/lib/site/home-content';
import { pageContainer } from '@/lib/site/layout';
import Image from 'next/image';
import Link from 'next/link';

export function ChatterBox() {
  return (
    <section id="chatter" className="relative scroll-mt-35 bg-black text-white">
      <div className="absolute inset-0 overflow-hidden">
        <Image src="/images/home/chatter-bg.png" alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/20" />
        <Image
          src="/images/home/chatter-bubbles.png"
          alt=""
          width={858}
          height={866}
          className="pointer-events-none absolute top-15 right-0 w-[min(85.8rem,70vw)] opacity-30"
        />
      </div>

      <div className={`${pageContainer} relative grid items-center gap-12 py-[12rem] min-[1200px]:grid-cols-[minmax(0,1fr)_71rem] min-[1200px]:py-[18rem]`}>
        <div className="max-w-[82.8rem]">
          <h2 className="text-[4.2rem] leading-12.5 font-bold capitalize min-[768px]:text-[6.4rem] min-[768px]:leading-18 min-[1200px]:text-[8.6rem] min-[1200px]:leading-23.25">
            The Story Doesn&apos;t End on the Last Page.
          </h2>
          <p className="mt-8 text-[3.6rem] leading-none font-medium text-brand min-[1200px]:mt-13.75 min-[1200px]:text-[6rem]">
            Welcome to Chatter Box.
          </p>
          <div className="mt-6 max-w-177.5 text-[1.8rem] leading-7.5 font-medium min-[1200px]:text-[2rem] min-[1200px]:leading-[3.3rem]">
            <p>Every short story gets its own focused conversation.</p>
            <p>Build fandom. Discuss what moved you. Challenged you. Stuck with you.</p>
            <p>In the Chatter Box it&apos;s all about the story.</p>
          </div>
          <Link
            href="/login"
            className="mt-10 inline-flex h-[4.6rem] items-center justify-center rounded-full bg-brand px-6.25 text-[2rem] leading-6.5 font-medium text-white"
          >
            Join the Conversation
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-177.5">
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="pointer-events-none absolute top-0 left-0 z-20 h-[4.8rem] w-full max-w-none object-fill"
          />
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="pointer-events-none absolute bottom-0 left-0 z-20 h-[4.8rem] w-full max-w-none object-fill"
          />
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="pointer-events-none absolute top-1/2 left-0 z-20 h-[4.8rem] w-170 max-w-none origin-center -translate-x-79 -translate-y-1/2 -rotate-90 object-fill"
          />
          <Image
            src="/images/home/pencil-frame.png"
            alt=""
            width={1024}
            height={435}
            className="pointer-events-none absolute top-1/2 right-0 z-20 h-[4.8rem] w-170 max-w-none origin-center translate-x-79 -translate-y-1/2 rotate-90 object-fill"
          />

          <div className="relative m-6.5 rounded-[1.8rem] bg-white px-10 py-11 text-black">
            <div className="flex gap-6">
              <Image
                src="/images/home/chatter-cover.png"
                alt=""
                width={95}
                height={107}
                className="h-[10.7rem] w-23.75 rounded-xl object-cover"
              />
              <div>
                <p className="inline-flex rounded-[0.9rem] border border-[#737373] px-1.25 py-1 text-[1.08rem] leading-[1.44rem] font-semibold text-[#737373]">
                  Sci-Fi / Thriller
                </p>
                <h3 className="mt-2 text-[3.15rem] leading-none font-semibold">Inception</h3>
                <p className="mt-2 text-[1.62rem] leading-4.5 font-medium">
                  by <span className="font-bold text-brand">Christopher Nolan</span>
                </p>
              </div>
            </div>
            <div className="mt-6 h-px bg-border-divider" />
            <ul className="mt-4 flex flex-col gap-6">
              {chatterComments.map((comment) => (
                <li key={comment.name} className="grid grid-cols-[5.6rem_minmax(0,1fr)_auto] items-start gap-4">
                  <Image
                    src={comment.avatar}
                    alt=""
                    width={56}
                    height={56}
                    className="size-[5.6rem] rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[1.6rem] leading-7.5 font-bold text-brand capitalize">{comment.name}</p>
                    <p className="max-w-105 text-[1.6rem] leading-7.5 font-medium capitalize">&ldquo;{comment.quote}&rdquo;</p>
                  </div>
                  <p className="flex items-center gap-2 text-[1.08rem] leading-[1.44rem] font-medium">
                    <Image src="/icons/home/heart.svg" alt="" width={13} height={12} className="h-[1.2rem] w-3.25" />
                    12
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-center">
              <Link
                href="/login"
                className="inline-flex h-[4.05rem] items-center justify-center rounded-full bg-black px-8 text-[1.35rem] leading-5.5 font-semibold text-[#fdfdf8]"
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
