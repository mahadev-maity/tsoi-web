import { BrandLogo } from '@/components/layout/brand-logo';
import { footerColumns, pageContainer, socialLinks } from '@/lib/site/layout';
import Image from 'next/image';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Image src="/images/home/footer-glow.svg" alt="" width={1443} height={1443} className="site-footer__glow" />
      <div className={`${pageContainer} site-footer__main`}>
        <div className="site-footer__grid">
          <div>
            <div className="site-footer__brand-row">
              <BrandLogo variant="footer" />
              <p className="site-footer__wordmark">TSOI</p>
            </div>
            <p className="site-footer__tagline">We’ve got a story to tell.</p>
            <a href="mailto:contact@thashortofit.com" className="site-footer__email">
              <Image src="/icons/home/mail.svg" alt="" width={20} height={20} className="site-footer__email-icon" />
              <span className="site-footer__email-text">contact@thashortofit.com</span>
            </a>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="site-footer__column">
              <span aria-hidden className="site-footer__divider" />
              <div>
                <h2 className="site-footer__column-title">{column.title}</h2>
                <ul className="site-footer__link-list">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="site-footer__link">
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

      <div className="site-footer__bottom">
        <div className={`${pageContainer} site-footer__bottom-inner`}>
          <p className="site-footer__copyright">© 2026 Tha Short of It. All Rights Reserved.</p>
          <ul className="site-footer__social">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} aria-label={item.label} className="site-footer__social-link">
                  <Image src={item.icon} alt="" width={40} height={40} className="site-footer__social-icon" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
