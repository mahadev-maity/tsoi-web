import Image from 'next/image';

type BrandLogoProps = {
  variant: 'header' | 'footer';
};

export function BrandLogo({ variant }: BrandLogoProps) {
  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <Image
        src="/images/home/logo.png"
        alt="Tha Short of It"
        width={4096}
        height={4096}
        priority={variant === 'header'}
        className="brand-logo__image"
      />
    </span>
  );
}
