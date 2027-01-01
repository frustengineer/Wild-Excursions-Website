// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { GERMAN_LIVE } from './src/i18n.mjs';

const indexableTigers = new Set(
  JSON.parse(readFileSync('src/data/indiaTigers.json', 'utf8')).parks.flatMap((park) => park.tigers).filter((tiger) => tiger.ix).map((tiger) => tiger.i),
);

/**
 * `astro dev` doesn't serve Netlify functions, so enquiry forms fail locally with
 * "We could not submit your enquiry". This runs the real handler in the dev server.
 *
 * Submissions go to the real CRM, exactly as they will in production. Set
 * WE_DEV_DRY_RUN=1 to print the payload to the terminal instead, when you want to
 * click through the form without creating leads.
 */
const netlifyFunctionsDev = {
  name: 'we-netlify-functions-dev',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/.netlify/functions/submit-enquiry', async (req, res) => {
      const send = (status, body) => {
        res.statusCode = status;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(body));
      };
      try {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const raw = Buffer.concat(chunks);

        if (process.env.WE_DEV_DRY_RUN) {
          console.log('\n[dev] enquiry submitted (dry run - not sent to the CRM):');
          console.log(raw.toString('utf8') || '(empty body)');
          send(200, { ok: true, dryRun: true, message: 'Dry run: lead was not sent to the CRM.' });
          return;
        }

        const mod = await import(pathToFileURL(resolve('netlify/functions/submit-enquiry.mjs')).href);
        // the function only trusts the production site, localhost and 127.0.0.1 - a phone
        // hitting the LAN address would be rejected, so present the request as localhost
        const headers = { ...req.headers, origin: 'http://localhost' };
        const request = new Request('http://localhost' + req.url, {
          method: req.method,
          headers,
          body: raw.length ? raw : undefined,
        });
        console.log('[dev] enquiry -> CRM (live)');
        // No real Netlify `context` locally — submit-enquiry.mjs falls back to
        // firing its post-response delivery work without context.waitUntil.
        const response = await mod.default(request, undefined);
        res.statusCode = response.status;
        response.headers.forEach((value, key) => res.setHeader(key, value));
        res.end(await response.text());
      } catch (error) {
        console.error('[dev] enquiry handler failed:', error);
        send(500, { ok: false, message: String(error?.message ?? error) });
      }
    });
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://wildexcursions.in',
  trailingSlash: 'always',
  image: {
    layout: 'constrained',
    responsiveStyles: true,
    breakpoints: [320, 480, 640, 960, 1280, 1920],
    // The public Cloudflare R2 bucket we serve photographs from. Astro only optimizes
    // remote images whose host is authorized here; anything else is passed through
    // untouched, with no WebP conversion and no srcset. Narrow on purpose: the bucket
    // id only, so a typo in a URL fails loudly instead of being silently proxied.
    remotePatterns: [
      { protocol: 'https', hostname: 'pub-3691e13341db4699b838a3352db4389c.r2.dev' },
    ],
  },
  vite: {
    plugins: [tailwindcss(), netlifyFunctionsDev]
  },

  integrations: [
    sitemap({
      // Exclude the ~1,500 dated departure pages (/tours/{jungle}/{slug}/{departure}/) from the
      // sitemap — they're noindex,follow (no canonical, to avoid mixed signals), so they shouldn't
      // compete for crawl budget or dilute ranking signals across near-duplicate content.
      filter: (page) => {
        const pathname = new URL(page).pathname;
        const explicitlyNoindex = new Set([
          '/tadoba-national-park/gallery/',
          '/pench-national-park/gallery/',
          '/tadoba-winter-safari-enquiry-form/',
        ]);
        if (!GERMAN_LIVE && pathname.startsWith('/de/')) return false;
        // Tiger pages with too little on record are noindex; the same flag decides both.
        const tiger = pathname.match(/^\/tigers-of-india\/(.+)\/$/);
        if (tiger) return indexableTigers.has(tiger[1]);
        return !/\/tours\/[^/]+\/[^/]+\/[^/]+\/$/.test(pathname) && !explicitlyNoindex.has(pathname);
      },
      // Do not add a build timestamp as `lastmod`; only trustworthy content-update dates belong there.
      // Reuse the newest dateModified the built page already publishes in its JSON-LD.
      // One sitemap file per section, so Search Console shows indexing coverage section by section.
      chunks: {
        tours: (item) => (/^\/tours\//.test(new URL(item.url).pathname) ? item : undefined),
        blog: (item) => (/^\/blogs\//.test(new URL(item.url).pathname) ? item : undefined),
        tadoba: (item) => (/^\/(tadoba|how-to-reach-tadoba)[/-]/.test(new URL(item.url).pathname) ? item : undefined),
        pench: (item) => (/^\/(pench|how-to-reach-pench)[/-]/.test(new URL(item.url).pathname) ? item : undefined),
        resorts: (item) => (/^\/resorts\//.test(new URL(item.url).pathname) ? item : undefined),
        tigers: (item) => (/^\/tigers-of-india\//.test(new URL(item.url).pathname) ? item : undefined),
        parks: (item) => (/^\/(national-parks|kanha-national-park|bandhavgarh-national-park)\//.test(new URL(item.url).pathname) ? item : undefined),
        wildlife: (item) => (/^\/(wildlife|wildlife-encyclopedia)\//.test(new URL(item.url).pathname) ? item : undefined),
      },
      serialize(item) {
        const file = resolve('dist', `.${new URL(item.url).pathname}`, 'index.html');
        if (!existsSync(file)) return item;
        const dates = [...readFileSync(file, 'utf8').matchAll(/"dateModified":"(\d{4}-\d{2}-\d{2})/g)].map(([, date]) => date).sort();
        if (dates.length) item.lastmod = dates.at(-1);
        return item;
      },
    }),
  ]
});
