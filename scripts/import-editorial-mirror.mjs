// Server/build only. Never import this module from a browser script.
import { loadPublishedTables } from '../src/lib/content-repository.mjs';

const isNetlifyProductionMain = process.env.CONTEXT === 'production' && process.env.BRANCH === 'main';
const isCloudflareProductionMain = process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH === 'main';

if (isNetlifyProductionMain || isCloudflareProductionMain) {
  await loadPublishedTables(undefined, new Date(), { importMirror: true });
} else {
  console.info('CMS mirror skipped: outside a production main build.');
}
