import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: "canil-website",
		compatibilityDate: "2026-12-10",
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
			// Animal photos (Cloudflare R2). Visitors load them from PUBLIC_R2_PHOTOS_URL;
			// the website uses this link to add and remove them, so it needs no secret key.
			// While developing on this Mac (npm run dev) this is a local stand-in bucket.
			// TODO at go-live: switch to the production bucket.
			PHOTOS: bindings.r2({ name: 'canil-photos-dev' }),
		},
		observability: {
			enabled: true,
		},
	},
});
