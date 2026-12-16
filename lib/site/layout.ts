/** Styled in `styles/core/_layout.scss`. */
export const pageContainer = 'page-container';

export const primaryNav = [
  { label: 'Home', href: '/' },
  { label: 'How It Works', href: '/#how-it-works' },
  {
    label: 'Discover Stories',
    href: '/discover-stories',
    activePaths: ['/discover-stories', '/story-details', '/writer-details'],
  },
  { label: 'Writers', href: '/#writers' },
  { label: 'Chatter Box', href: '/#chatter' },
] as const;

export const footerColumns = [
  {
    title: 'Quick Links',
    links: [
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Featured Stories', href: '/discover-stories' },
      { label: 'Chatter Box', href: '/#chatter' },
      { label: 'Join TSOI', href: '/login' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Terms of Service', href: '/#policies' },
      { label: 'Privacy Policy', href: '/#policies' },
      { label: 'Community Guidelines', href: '/#policies' },
      { label: 'Copyright Policy', href: '/#policies' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help', href: '/#support' },
      { label: 'Contact TSOI', href: 'mailto:contact@thashortofit.com' },
      { label: 'Report a Concern', href: '/#support' },
    ],
  },
] as const;

export const socialLinks = [
  { label: 'TikTok', href: '/#tiktok', icon: '/icons/home/social-1.svg' },
  { label: 'Reddit', href: '/#reddit', icon: '/icons/home/social-2.svg' },
  { label: 'Facebook', href: '/#facebook', icon: '/icons/home/social-3.svg' },
  { label: 'Instagram', href: '/#instagram', icon: '/icons/home/social-4.svg' },
  { label: 'LinkedIn', href: '/#linkedin', icon: '/icons/home/social-5.svg' },
  { label: 'X', href: '/#x', icon: '/icons/home/social-6.svg' },
] as const;
