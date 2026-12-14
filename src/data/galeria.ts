import imagens from './imagens.json';

type IdImagem = keyof typeof imagens;

export const alternativas = {
  'cartaz-doacao-pix': 'Cartaz de doação via Pix com os logotipos da associação e do projeto Mudando Vidas.',
  'dupla-em-campo': 'Dois jogadores de uniforme verde e branco lado a lado na pista ao redor do campo.',
  'lulu-sorriso': 'Retrato de Luiz de Oliveira Silva, Lulu Sorriso, ao lado do nome do centro social.',
  'voluntarios-fundadores': 'Sete voluntários fundadores reunidos com uma bola no campo de futebol.',
  'acoes-comunitarias-doacoes': 'Caminhonete com a caçamba cheia de pacotes de alimentos para doação.',
  'aniversariantes-do-mes': 'Crianças e adultos atrás da mesa com bolo e salgados na comemoração do mês.',
  'arraia': 'Público reunido sob bandeirinhas coloridas no arraiá à noite.',
  'atividades-socioeducativas': 'Grupo reunido com crianças de camisetas azuis diante de um mural de fotografias.',
  'capoeira': 'Participante faz um movimento de capoeira com as mãos no gramado, no centro da roda.',
  'centro-social-vista-aerea': 'Vista aérea do centro social com a horta ao lado do prédio e pessoas no gramado.',
  'colheita': 'Grupo exibe verduras recém-colhidas perto dos canteiros.',
  'danca-funcional': 'Participantes reunidos na quadra iluminada, entre cones de treino.',
  'educacao-ambiental': 'Duas mulheres seguram juntas um maço de verduras ao lado da horta.',
  'escuta-ativa': 'Participantes sentados em círculo durante uma conversa no salão.',
  'eventos-culturais': 'Crianças com sombrinhas coloridas se apresentam na quadra coberta.',
  'exercicio-fisico': 'Participantes fazem exercícios deitados em colchonetes no salão.',
  'festa-da-familia': 'Apresentação diante do público e de uma faixa da Festa da Família.',
  'festival-de-pipas': 'Adultos mostram pipas de vários formatos às crianças sentadas na quadra.',
  'futebol-canto-do-rio': 'Equipe de futebol no gramado em frente à sede do Canto do Rio Futebol Clube.',
  'futebol-equipe': 'Equipe de uniforme verde reunida no campo com montanhas ao fundo.',
  'futebol-jogo': 'Jogador disputa a bola perto do gol durante uma partida.',
  'grupo-comunidade': 'Pessoas de diferentes gerações reunidas no salão da associação.',
  'homenagem-mulheres': 'Grupo reunido entre mesas e balões na homenagem às mulheres.',
  'horta-agroecologica': 'Canteiros de hortaliças em fileiras ao ar livre.',
  'horta-com-escola': 'Crianças plantam mudas com a ajuda de adultos em um canteiro.',
  'inclusao-social': 'Participante sorridente segura um presente em meio ao público.',
  'jiu-jitsu': 'Turma de camisetas azuis em fileiras sobre o tatame.',
  'lancamento-mudando-vidas': 'Apresentação com microfone diante do público no lançamento do Mudando Vidas.',
  'multiesportes-quadra': 'Crianças com coletes coloridos em atividade na quadra coberta.',
  'obras-1': 'Pessoas espalham concreto entre paredes de blocos durante a obra.',
  'obras-2': 'Equipe trabalha com carrinhos de mão na área externa do prédio.',
  'parceria-saude': 'Grupo reunido ao lado do púlpito com o escudo da associação.',
  'proerd-palestra': 'Policial fala ao microfone durante a palestra do PROERD.',
  'proerd-turma': 'Turma reunida com uma faixa do PROERD no salão.',
  'psicologia-assistencia-social': 'Duas mulheres com camisetas da associação sentadas lado a lado.',
  'reuniao-comunitaria': 'Grupo reunido no salão, com cadeiras e um carrinho de bebê à frente.',
  'roda-de-conversa': 'Participantes reunidos atrás de uma mesa com materiais impressos.',
  'saude-afericao-pressao': 'Aferição de pressão arterial com braçadeira no braço de uma participante sentada.',
  'saude-massoterapia': 'Atendimento de massoterapia nas costas de uma participante deitada na maca.',
  'sede-reuniao': 'Participantes sentados ao redor de uma mesa de reunião na sede.',
  'todos-contra-drogas-1': 'Apresentação na quadra diante do painel do projeto Todos Contra as Drogas.',
  'todos-contra-drogas-2': 'Crianças em fila na quadra acompanham uma apresentação do projeto.',
  'trabalho-em-equipe': 'Crianças em roda seguram cordões ligados a um balde dentro de um bambolê.',
  escudo: 'Escudo da Associação Família Voluntária Deixa Que Eu Chuto.',
  'mudando-vidas': 'Projeto Mudando Vidas, com uma árvore de mãos coloridas sobre ondas azuis.',
} satisfies Record<IdImagem, string>;

export const qrPix = {
  arquivo: 'destaques/qr-pix.png',
  alt: 'QR Code para doação via Pix à associação.',
} as const;

export interface Foto {
  id: IdImagem;
  alt: string;
  arquivo: string;
  largura: number;
  altura: number;
  variantes: { largura: number; avif: string; webp: string }[];
}

// Caminhos relativos a src/assets. O catálogo não importa fotos para o site.
export const galeria: Foto[] = (Object.keys(imagens) as IdImagem[])
  .filter(id => imagens[id].pasta === 'fotos')
  .map(id => {
    const { pasta, arquivo, largura, altura, larguras } = imagens[id];
    return {
      id, alt: alternativas[id], arquivo: pasta + '/' + arquivo, largura, altura,
      variantes: larguras.map(largura => {
        const base = pasta + '/responsivas/' + id + '-' + largura;
        return { largura, avif: base + '.avif', webp: base + '.webp' };
      }),
    };
  });
