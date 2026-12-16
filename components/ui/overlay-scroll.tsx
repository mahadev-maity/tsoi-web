'use client';

import { overlayScrollOptions } from '@/lib/ui/overlay-scroll';
import type { OverlayScrollbars, PartialOptions } from 'overlayscrollbars';
import {
  OverlayScrollbarsComponent,
  type OverlayScrollbarsComponentRef,
} from 'overlayscrollbars-react';
import 'overlayscrollbars/overlayscrollbars.css';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode, type Ref } from 'react';

type OverlayScrollProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  children: ReactNode;
  options?: PartialOptions;
  ref?: Ref<OverlayScrollbarsComponentRef<'div'>>;
};

function mergeOptions(options?: PartialOptions): PartialOptions {
  return {
    ...overlayScrollOptions,
    ...options,
    scrollbars: {
      ...overlayScrollOptions.scrollbars,
      ...options?.scrollbars,
    },
  };
}

export function OverlayScroll({ options, children, ref, ...rest }: OverlayScrollProps) {
  return (
    <OverlayScrollbarsComponent ref={ref} defer options={mergeOptions(options)} {...rest}>
      {children}
    </OverlayScrollbarsComponent>
  );
}

function scrollRootToLocation(instance: OverlayScrollbars | null) {
  const viewport = instance?.elements().viewport;
  if (!viewport) return;
  const id = window.location.hash.slice(1);
  const previous = viewport.style.scrollBehavior;
  viewport.style.scrollBehavior = 'auto';
  if (!id) {
    viewport.scrollTop = 0;
  } else {
    const target = document.getElementById(id);
    if (target) {
      const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top =
        target.getBoundingClientRect().top -
        viewport.getBoundingClientRect().top +
        viewport.scrollTop -
        margin;
      viewport.scrollTop = Math.max(0, top);
    }
  }
  viewport.style.scrollBehavior = previous;
}

export function OverlayScrollRoot({ children }: { children: ReactNode }) {
  const ref = useRef<OverlayScrollbarsComponentRef<'div'>>(null);
  const pathname = usePathname();

  useEffect(() => {
    scrollRootToLocation(ref.current?.osInstance() ?? null);
  }, [pathname]);

  useEffect(() => {
    const onLocationChange = () => {
      scrollRootToLocation(ref.current?.osInstance() ?? null);
    };
    window.addEventListener('hashchange', onLocationChange);
    return () => window.removeEventListener('hashchange', onLocationChange);
  }, []);

  return (
    <OverlayScrollbarsComponent
      ref={ref}
      className="overlay-scroll-root h-full"
      options={mergeOptions({ overflow: { x: 'hidden', y: 'scroll' } })}
      events={{ initialized: (instance) => scrollRootToLocation(instance) }}
    >
      <div className="flex min-h-dvh flex-col">{children}</div>
    </OverlayScrollbarsComponent>
  );
}
