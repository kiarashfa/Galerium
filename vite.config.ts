import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, THEME_COLOR } from './site.config.ts';

/**
 * Fans site.config.ts out to every place that needs it:
 *   - fills the %TOKEN% placeholders in index.html and public/404.html
 * so the site URL lives in exactly one file. robots.txt and sitemap-index.xml are written after the
 * build by scripts/make-sitemap.mjs, from the canonical link in the built index.html.
 */
function siteMetadata(): Plugin {
  const tokens: Record<string, string> = {
    SITE_URL,
    SITE_NAME,
    SITE_TITLE,
    SITE_DESCRIPTION,
    THEME_COLOR,
  };

  const fill = (html: string) =>
    html.replace(/%([A-Z_]+)%/g, (match, key: string) => (key in tokens ? tokens[key] : match));

  return {
    name: 'galerium-site-metadata',
    transformIndexHtml: { order: 'pre', handler: fill },
    // public/404.html is copied verbatim by Vite, so fill its tokens on the way out.
    writeBundle: {
      sequential: true,
      async handler(options) {
        const { readFile, writeFile } = await import('node:fs/promises');
        const { existsSync } = await import('node:fs');
        const path = await import('node:path');
        const out = path.join(options.dir ?? 'dist', '404.html');
        if (!existsSync(out)) return;
        await writeFile(out, fill(await readFile(out, 'utf8')));
      },
    },
  };
}

// base: './' makes every asset URL relative, so the built site works from
// any subpath (e.g. GitHub Pages project sites) without config changes.
export default defineConfig({
  base: './',
  plugins: [react(), siteMetadata()],
});
