import { defineConfig } from 'astro/config';
import { loadEnvFile } from 'node:process';
import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import retiradas from './src/data/fotos-retiradas.json' with { type: 'json' };

if (existsSync('.env')) loadEnvFile();
const site = process.env.SITE_URL?.trim();
if (site && !/^https:\/\/[a-z0-9.-]+\/?$/i.test(site)) {
  throw new Error('SITE_URL deve conter apenas https:// e o domínio confirmado.');
}

export default defineConfig({
  output: 'static',
  vite: {
    plugins: [{
      name: 'omitir-fotos-retiradas',
      enforce: 'pre',
      resolveId(id) {
        // Os imports estáticos também emitiriam o original, mesmo sem renderizar a foto.
        const foto = id.match(/assets\/(fotos|destaques)\/([^/]+)\.jpg$/);
        if (foto && (retiradas.includes(foto[2]) || !existsSync('src/' + foto[0]))) return '\0foto-retirada';
      },
      load(id) {
        if (id === '\0foto-retirada') return 'export default null';
      },
    }],
  },
  site: site || undefined,
  integrations: [{
    name: 'indexacao',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        let robots = 'User-agent: *\nAllow: /\n';
        if (site) {
          const urls = pages.filter(({ pathname }) => !/^\/?404(?:\.html|\/)?$/.test(pathname))
            .map(({ pathname }) => new URL(pathname, site).href)
            .map(url => '  <url><loc>' + url + '</loc></url>');
          const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>'];
          await writeFile(new URL('sitemap.xml', dir), xml.join('\n'));
          robots += 'Sitemap: ' + new URL('/sitemap.xml', site).href + '\n';
        }
        await writeFile(new URL('robots.txt', dir), robots);
      },
    },
  }],
});
