import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves project repositories from /<repository-name>/.
// Keep local development at / and apply the repository base only in Actions.
const repositoryName = 'riaj-hasan-portfolio';
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: 'https://RiajHasan25.github.io',
  base: isGitHubPagesBuild ? `/${repositoryName}` : '/',
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
