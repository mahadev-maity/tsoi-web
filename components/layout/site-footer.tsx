import { BrandLogo } from '@/components/layout/brand-logo';
import { footerColumns, pageContainer, socialLinks } from '@/lib/site/layout';
import Image from 'next/image';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <Image
        src="/images/home/footer-glow.svg"
        alt=""
        width={1443}
        height={1443}
        className="pointer-events-none absolute top-86.5 left-1/2 w-[108.6rem] max-w-none -translate-x-1/2"
      />
      <div className={`${pageContainer} relative pt-[16.3rem]`}>
        <div className="grid gap-10 min-[1200px]:grid-cols-[minmax(0,1.3fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,0.8fr)] min-[1200px]:gap-0">
          <div>
            <div className="flex items-center gap-4">
              <BrandLogo variant="footer" />
              <p className="text-[5rem] leading-10 font-extrabold text-brand uppercase">TSOI</p>
            </div>
            <p className="mt-4 text-[2rem] leading-7.75 font-semibold text-brand italic">
              We’ve got a story to tell.
            </p>
            <a href="mailto:contact@thashortofit.com" className="mt-6 inline-flex items-center gap-3">
              <Image src="/icons/home/mail.svg" alt="" width={20} height={20} className="size-5" />
              <span className="text-[1.6rem] leading-5">contact@thashortofit.com</span>
            </a>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="contents">
              <span aria-hidden className="hidden w-px bg-white/25 min-[1200px]:mx-10 min-[1200px]:block" />
              <div>
                <h2 className="text-[2rem] leading-7.5 font-semibold text-brand">{column.title}</h2>
                <ul className="mt-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-[1.8rem] leading-11.25 text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-10 border-t border-white/20">
        <div className={`${pageContainer} flex flex-col gap-6 py-8 min-[768px]:h-[9.4rem] min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[768px]:py-0`}>
          <p className="text-[1.6rem] leading-7.5">© 2026 Tha Short of It. All Rights Reserved.</p>
          <ul className="flex items-center gap-[1.2rem]">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} aria-label={item.label} className="block size-[4.007rem]">
                  <Image src={item.icon} alt="" width={40} height={40} className="size-[4.007rem]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
