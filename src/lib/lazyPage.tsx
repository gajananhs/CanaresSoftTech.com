import { lazy, type ComponentType } from 'react';

export interface PreloadablePage {
  (): React.JSX.Element;
  preload: () => Promise<void>;
}

/**
 * A code-split page that can be preloaded before render. Preloading the current route before
 * hydration means the first client render matches the prerendered HTML without suspending.
 */
export function lazyPage(loader: () => Promise<{ default: ComponentType }>): PreloadablePage {
  let Loaded: ComponentType | null = null;
  let pending: Promise<void> | null = null;

  const preload = () => {
    pending ??= loader().then((mod) => {
      Loaded = mod.default;
    });
    return pending;
  };

  const LazyComponent = lazy(async () => {
    await preload();
    return { default: Loaded as ComponentType };
  });

  const Page = (() => {
    const Component = Loaded;
    return Component ? <Component /> : <LazyComponent />;
  }) as PreloadablePage;
  Page.preload = preload;
  return Page;
}
