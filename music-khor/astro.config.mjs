import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel/serverless";

export default defineConfig({
  integrations: [tailwind(), react()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  output: 'server',
  adapter: vercel()
});
