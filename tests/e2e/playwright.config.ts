import site from './site.config.ts';
import { defineE2E } from './standards/config.ts';

// The pages draw a WebGL scene; software rendering on a busy machine needs more than 30 s.
export default defineE2E(site, { timeout: 60_000 });
