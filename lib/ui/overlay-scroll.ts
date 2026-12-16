import type { PartialOptions } from 'overlayscrollbars';

/** Shared overlay scrollbar options. Visuals live on `.os-theme-tsoi` in `app/globals.scss`. */
export const overlayScrollOptions = {
  scrollbars: {
    theme: 'os-theme-tsoi',
    autoHide: 'never',
    visibility: 'auto',
  },
} satisfies PartialOptions;
