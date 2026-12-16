try {
  const navigation = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;

  if (navigation?.type === 'reload') {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }
} catch {
  // Scroll reset is best-effort and must not block startup.
}
