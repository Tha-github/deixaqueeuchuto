import sharp from 'sharp';
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'node:path';

// Margens em pixels na ordem esquerda, topo, direita, base.
const cortes = {
  'acoes-comunitarias-doacoes': [3, 3, 3, 3],
  'aniversariantes-do-mes': [50, 50, 225, 130],
  'centro-social-vista-aerea': [0, 0, 142, 16],
  'danca-funcional': [52, 52, 52, 52],
  'educacao-ambiental': [48, 48, 48, 48],
  'eventos-culturais': [0, 140, 0, 0],
  'festival-de-pipas': [10, 16, 16, 5],
  'futebol-equipe': [52, 52, 52, 52],
  'futebol-jogo': [0, 85, 0, 0],
  'grupo-comunidade': [0, 143, 0, 143],
  'homenagem-mulheres': [50, 50, 147, 50],
  'horta-com-escola': [21, 21, 21, 21],
  'proerd-palestra': [0, 0, 94, 0],
  'proerd-turma': [0, 0, 105, 0],
  'roda-de-conversa': [35, 35, 70, 68],
  'saude-afericao-pressao': [6, 6, 157, 9],
  'todos-contra-drogas-2': [0, 0, 0, 181],
};

const catalogo = {};
for (const pasta of ['destaques', 'fotos', 'logos']) {
  const destino = 'src/assets/' + pasta;
  mkdirSync(destino + '/responsivas', { recursive: true });
  for (const arquivo of readdirSync('materiais/' + pasta).sort()) {
    const {name, ext} = parse(arquivo);
    const origem = sharp('materiais/' + pasta + '/' + arquivo);
    const meta = await origem.metadata();
    const [left, top, direita, base] = cortes[name] ?? [0, 0, 0, 0];
    const width = meta.width - left - direita;
    const height = meta.height - top - base;
    if (name === 'cartaz-doacao-pix') {
      await origem.clone().extract({left:310, top:690, width:520, height:500})
        .png().toFile(destino + '/qr-pix.png');
    }
    const foto = origem.extract({left, top, width, height});
    const copia = foto.clone();
    if (ext === '.jpg') copia.jpeg({quality: 96, chromaSubsampling:'4:4:4'});
    await copia.toFile(destino + '/' + arquivo);
    const tamanhos = pasta === 'logos' ? [96,192,384,768] : [320,640,960,1440];
    const larguras = [...new Set(tamanhos.map(w => Math.min(w, width)))];
    for (const w of larguras) {
      const caminho = destino + '/responsivas/' + name + '-' + w;
      const variante = foto.clone().resize({width:w, withoutEnlargement:true});
      await variante.clone().avif({quality:65, effort:2}).toFile(caminho + '.avif');
      await variante.webp({quality:85}).toFile(caminho + '.webp');
    }
    catalogo[name] = {pasta, arquivo, largura:width, altura:height, larguras};
    console.log(name, width, height);
  }
}
writeFileSync('src/data/imagens.json', JSON.stringify(catalogo, null, 2) + '\n');

