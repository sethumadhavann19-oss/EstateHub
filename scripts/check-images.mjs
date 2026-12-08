// Verifies that every remote photo used by the app still loads. Needs internet.
import { allImageUrls } from '../src/data/images.js';

let failed = 0;
for (const url of allImageUrls) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    console.log('OK  ', url);
  } catch (err) {
    failed += 1;
    console.log('FAIL', url, '-', err.message);
  }
}
console.log(`\n${allImageUrls.length - failed}/${allImageUrls.length} images reachable`);
process.exit(failed ? 1 : 0);
