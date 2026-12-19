import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://aakash-yadav-portfolio1.verywellpeoplexyz.workers.dev'
});
