import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Sub-path the build is served from. CI feeds it from actions/configure-pages
// (base_path), so the same build works on <org>.github.io, a project path such
// as /.github, or a custom domain. Must start with `/` and not end with one.
const basePath = process.env['BASE_PATH'] ?? '';
// Canonical site URL: canonical links, JSON-LD, sitemap. Every deployment
// (including the mirror under ziptie.software/.github/) points here, so
// search engines index one copy. Empty means "use the primary site".
const siteOrigin = (
  process.env['SITE_URL'] || 'https://ziptie.software'
).replace(/\/+$/, '');

if (basePath !== '' && !/^\/[^/].*[^/]$|^\/[^/]$/.test(basePath)) {
  throw new Error(`BASE_PATH must look like "/path", got "${basePath}"`);
}

export default defineConfig({
  define: {
    // Absolute site URL with trailing slash: canonical links, JSON-LD, sitemap
    __SITE_URL__: JSON.stringify(`${siteOrigin}/`),
    // Optional public contact address; the mailto link renders only when set
    __CONTACT_EMAIL__: JSON.stringify(
      process.env['PUBLIC_CONTACT_EMAIL'] ?? '',
    ),
  },
  build: {
    assetsInlineLimit: (file) =>
      /\.(woff2?|ttf)$/.test(file) ? false : undefined,
  },
  plugins: [
    sveltekit({
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        strict: true,
      }),
      paths: {
        base: basePath as '' | `/${string}`,
        // Absolute URLs: 404.html is served at arbitrary depths by GitHub Pages
        relative: false,
      },
      // GitHub Pages cannot set headers: Kit emits the policy as a <meta> tag
      // and hashes its own inline bootstrap script.
      csp: {
        mode: 'hash',
        directives: {
          'default-src': ['self'],
          'script-src': ['self'],
          'style-src': ['self', 'unsafe-inline'],
          'img-src': ['self', 'data:'],
          'font-src': ['self'],
          'connect-src': ['self'],
          'object-src': ['none'],
          'base-uri': ['self'],
          'form-action': ['self'],
        },
      },
      prerender: {
        entries: [
          '*',
          '/robots.txt',
          '/sitemap.xml',
          '/llms.txt',
          '/llms-full.txt',
          '/.well-known/llms.txt',
          '/.well-known/security.txt',
          '/.well-known/api-catalog',
          '/openapi.json',
        ],
        handleHttpError: 'fail',
      },
    }),
  ],
});
