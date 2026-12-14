import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import { album } from '../../data/album';
import imagens from '../../data/imagens.json';

// Só as variantes das fotos incluídas no álbum entram na saída estática.
export const getStaticPaths = (() => album.flatMap(([id]) =>
  imagens[id].larguras.map(largura => ({ params: { arquivo: id + '-' + largura + '.webp' } }))
)) satisfies GetStaticPaths;

export const GET: APIRoute = async ({params}) => {
  const foto = await readFile('src/assets/fotos/responsivas/' + params.arquivo);
  return new Response(new Uint8Array(foto), { headers: { 'Content-Type': 'image/webp' } });
};
