import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { preloadAllRoutes } from './routes';

export { allRoutes, notFoundMeta } from './config/seo';
export { site } from './config/site';
export { modules } from './content/modules';

let ready: Promise<unknown> | null = null;

/** Render a route to static HTML for the prerenderer. */
export async function render(url: string): Promise<string> {
  ready ??= preloadAllRoutes();
  await ready;
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
