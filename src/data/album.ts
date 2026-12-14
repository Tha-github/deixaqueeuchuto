import { existsSync } from 'node:fs';
import { areas } from './atividades';
import type { alternativas } from './galeria';

type Id = keyof typeof alternativas;

// Para retirar imagens, edite fotos-retiradas.json e refaça o build.
// Exemplo: ["capoeira", "futebol-equipe"]
import fotosRetiradas from './fotos-retiradas.json';
const omitidas = new Set<string>(fotosRetiradas);
export const exibirFoto = (id: Id) => !omitidas.has(id) &&
  ['fotos', 'destaques'].some(pasta => existsSync(`src/assets/${pasta}/${id}.jpg`));

export const filtros = [...areas.map(area => area.nome), 'Centro Social'];
type Registro = [Id, 0 | 1 | 2 | 3 | 4 | 5 | 6, string];

// Identificador, índice da área e legenda.
const registros: Registro[] = [
  ['capoeira', 0, 'Roda de capoeira no gramado'],
  ['colheita', 5, 'Colheita de verduras na horta agroecológica'],
  ['arraia', 1, 'Arraiá da comunidade'],
  ['escuta-ativa', 3, 'Encontro de escuta e diálogo'],
  ['atividades-socioeducativas', 4, 'Encontro de atividades socioeducativas'],
  ['saude-afericao-pressao', 2, 'Aferição de pressão arterial'],
  ['futebol-equipe', 0, 'Equipe de futebol reunida em campo'],
  ['festival-de-pipas', 1, 'Apresentação das pipas na quadra'],
  ['horta-com-escola', 5, 'Plantio de mudas com a escola do bairro'],
  ['grupo-comunidade', 3, 'Encontro da comunidade no salão'],
  ['todos-contra-drogas-2', 4, 'Encontro do projeto Todos Contra as Drogas'],
  ['exercicio-fisico', 2, 'Exercícios no salão'],
  ['centro-social-vista-aerea', 6, 'Vista aérea do Centro Lulu Sorriso'],
  ['lancamento-mudando-vidas', 6, 'Lançamento do projeto Mudando Vidas'],
  ['acoes-comunitarias-doacoes', 3, 'Mobilização para a doação de alimentos'],
  ['eventos-culturais', 1, 'Apresentação cultural com sombrinhas'],
  ['saude-massoterapia', 2, 'Atendimento de massoterapia'],
  ['futebol-canto-do-rio', 0, 'Futebol no campo do Canto do Rio'],
  ['aniversariantes-do-mes', 1, 'Comemoração dos aniversariantes do mês'],
  ['educacao-ambiental', 5, 'Educação ambiental na horta'],
  ['jiu-jitsu', 0, 'Aula de jiu-jítsu no tatame'],
  ['proerd-palestra', 4, 'Palestra do PROERD'],
  ['proerd-turma', 4, 'Encontro da turma do PROERD'],
  ['festa-da-familia', 1, 'Apresentação na Festa da Família'],
  ['multiesportes-quadra', 0, 'Multiesportes na quadra coberta'],
  ['reuniao-comunitaria', 3, 'Reunião comunitária'],
  ['horta-agroecologica', 5, 'Canteiros da horta agroecológica'],
  ['parceria-saude', 2, 'Encontro da parceria na área da saúde'],
  ['homenagem-mulheres', 1, 'Homenagem às mulheres'],
  ['inclusao-social', 3, 'Atividade de inclusão social'],
  ['futebol-jogo', 0, 'Partida de futebol'],
  ['roda-de-conversa', 3, 'Participantes da roda de conversa'],
  ['obras-1', 6, 'Concretagem durante as obras do Centro'],
  ['obras-2', 6, 'Trabalho na área externa do Centro'],
  ['sede-reuniao', 6, 'Reunião na sede da associação'],
  ['danca-funcional', 0, 'Dança e treinamento funcional na quadra'],
  ['todos-contra-drogas-1', 4, 'Apresentação do projeto Todos Contra as Drogas'],
  ['psicologia-assistencia-social', 3, 'Psicologia e assistência social'],
  ['trabalho-em-equipe', 0, 'Dinâmica de trabalho em equipe'],
];

export const album = registros.filter(([id]) => exibirFoto(id));
