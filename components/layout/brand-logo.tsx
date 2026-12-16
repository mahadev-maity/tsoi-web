import Image from 'next/image';

type BrandLogoProps = {
  variant: 'header' | 'footer';
};

const crops = {
  header: {
    box: 'h-[8.6rem] w-[6.7rem]',
    image: { height: '137.2%', width: '175.79%', left: '-37.75%', top: '-18.37%' },
  },
  footer: {
    box: 'h-[11.676rem] w-[8.734rem]',
    image: { height: '136.87%', width: '184.55%', left: '-44.05%', top: '-18.15%' },
  },
} as const;

export function BrandLogo({ variant }: BrandLogoProps) {
  const crop = crops[variant];

  return (
    <span className={`relative block overflow-hidden ${crop.box}`}>
      <Image
        src="/images/home/logo.png"
        alt="Tha Short of It"
        width={4096}
        height={4096}
        priority={variant === 'header'}
        className="absolute max-w-none"
        style={{ ...crop.image, maxWidth: 'none' }}
      />
    </span>
  );
}
