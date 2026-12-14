import { readFile, readdir, writeFile } from 'node:fs/promises';

// O Pages serve o site em uma subpasta. A prévia local continua na raiz.
const base = '/deixaqueeuchuto';
for (const arquivo of await readdir('dist', { recursive: true })) {
  if (!/\.(html|css)$/.test(arquivo)) continue;
  const caminho = 'dist/' + arquivo;
  const texto = await readFile(caminho, 'utf8');
  const ajustado = texto
    .replace(/(\b(?:href|src|data-grande)=["']|url\(["']?)\/(?!\/)/g, '$1' + base + '/')
    .replace(/\bsrcset="([^"]+)"/g, atributo =>
      atributo.replace(/(["\s])\/(?!\/)/g, '$1' + base + '/'));
  await writeFile(caminho, ajustado);
}
