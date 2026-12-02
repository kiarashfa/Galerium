import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, THEME_COLOR } from './site.config.ts';

/**
 * Fans site.config.ts out to every place that needs it:
 *   - fills the %TOKEN% placeholders in index.html and public/404.html
 *   - emits robots.txt and sitemap-index.xml with the real deployed URL
 * so the site URL lives in exactly one file.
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
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}sitemap-index.xml`, ''].join(
          '\n',
        ),
      });

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap-index.xml',
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          '  <url>',
          `    <loc>${SITE_URL}</loc>`,
          `    <lastmod>${today}</lastmod>`,
          '    <changefreq>monthly</changefreq>',
          '    <priority>1.0</priority>',
          '  </url>',
          '</urlset>',
          '',
        ].join('\n'),
      });
    },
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
