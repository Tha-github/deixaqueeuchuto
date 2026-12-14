import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import sharp from 'sharp';

const arquivos = readdirSync('dist', {recursive:true}).map(f => f.replaceAll('\\', '/'));
const paginas = arquivos.filter(f => f.endsWith('.html'));
const titulos = new Set();
const descricoes = new Set();
const cores = new Set();
const externos = new Set();
const ler = nome => readFileSync('dist/' + nome, 'utf8');
let links = 0;
let imagens = 0;
const sitemap = existsSync('dist/sitemap.xml') && ler('sitemap.xml');
assert(!existsSync('dist/estilo'));
assert.equal(!!sitemap, ler('robots.txt').includes('Sitemap:'));

for (const arquivo of arquivos) {
  if (/\.(png|jpe?g|avif|webp)$/i.test(arquivo)) {
    const meta = await sharp('dist/' + arquivo).metadata();
    assert(!meta.exif && !meta.xmp && !meta.iptc, 'Metadados em ' + arquivo);
    imagens++;
    continue;
  }
  if (!/\.(html|css|js|txt|xml)$/.test(arquivo)) continue;
  const texto = ler(arquivo);
  assert(!/(?:BEGIN [A-Z ]*PRIVATE KEY|AKIA[A-Z0-9]{16}|gh[pousr]_\w{30}|AIza[\w-]{35}|(?:password|senha|api[_-]?key|secret|token)\s*[:=]\s*["'][^"']{6})/i.test(texto), 'Verificar credenciais em ' + arquivo);
  assert(!/associacao\.test|localhost:|\/estilo\/|lorem ipsum|70 famílias|década de (?:19)?70/i.test(texto), arquivo);
  const css = arquivo.endsWith('.css') ? texto : [...texto.matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map(m=>m[1]).join('');
  for (const [cor] of css.matchAll(/#[a-f0-9]{3,8}\b/ig)) {
    if (![4,5,7,9].includes(cor.length)) continue;
    const hex = cor.length < 6 ? cor.slice(1).split('').map(x=>x+x).join('') : cor.slice(1);
    const [r,g,b] = hex.match(/../g).map(n=>parseInt(n,16));
    assert(!(r>g && r>b), 'Verificar cor ' + cor);
    cores.add(cor);
  }
  assert(!/\b(red|crimson|firebrick|tomato|maroon|salmon)\b/i.test(css));
  if (!arquivo.endsWith('.html')) continue;
  titulos.add(texto.match(/<title>(.+?)<\/title>/)[1]);
  descricoes.add(texto.match(/<meta name="description" content="([^"]+)"/)[1]);
  assert(texto.includes('property="og:title"') && texto.includes('property="og:description"'));
  if (arquivo !== '404.html') {
    const ong = JSON.parse(texto.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
    assert.equal(ong['@type'], 'NGO');
    assert.equal(ong.taxID, '18.363.853/0001-53');
    const canonical = texto.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(Boolean(canonical), Boolean(sitemap));
    if (canonical) {
      assert(sitemap.includes('<loc>' + canonical + '</loc>'));
      assert.equal(new URL(canonical).pathname, '/' + arquivo.replace(/index\.html$/, ''));
      assert(texto.includes('property="og:url" content="' + canonical + '"'));
      assert(existsSync('dist' + new URL(ong.logo).pathname));
    }
  } else assert(texto.includes('content="noindex"'));
  for (const [,destino] of texto.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(destino, 'https://local.invalid/' + arquivo);
    if (url.hostname !== 'local.invalid') { externos.add(url.hostname || url.protocol); continue; }
    const caminho = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
    assert(arquivos.includes(caminho), arquivo + ' → ' + destino);
    if (url.hash) assert(ler(caminho).includes('id="' + url.hash.slice(1) + '"'), destino);
    links++;
  }
}
assert.equal(titulos.size, paginas.length);
assert.equal(descricoes.size, paginas.length);
console.log({ paginas:paginas.length, imagens, links, cores:[...cores], externos:[...externos] });
