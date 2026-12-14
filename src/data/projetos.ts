import extra0 from '../assets/fotos/jiu-jitsu.jpg';
import extra1 from '../assets/fotos/eventos-culturais.jpg';
import extra2 from '../assets/fotos/saude-massoterapia.jpg';
import extra3 from '../assets/fotos/grupo-comunidade.jpg';
import extra4 from '../assets/fotos/atividades-socioeducativas.jpg';
import extra5 from '../assets/fotos/horta-agroecologica.jpg';
import type { ImageMetadata } from 'astro';
import { areas, type Area } from './atividades';
import type { alternativas } from './galeria';
import capoeira from '../assets/fotos/capoeira.jpg';
import futebol from '../assets/fotos/multiesportes-quadra.jpg';
import arraia from '../assets/fotos/arraia.jpg';
import pipas from '../assets/fotos/festival-de-pipas.jpg';
import exercicio from '../assets/fotos/exercicio-fisico.jpg';
import pressao from '../assets/fotos/saude-afericao-pressao.jpg';
import escuta from '../assets/fotos/escuta-ativa.jpg';
import reuniao from '../assets/fotos/reuniao-comunitaria.jpg';
import prevencao from '../assets/fotos/todos-contra-drogas-2.jpg';
import proerd from '../assets/fotos/proerd-palestra.jpg';
import colheita from '../assets/fotos/colheita.jpg';
import plantio from '../assets/fotos/horta-com-escola.jpg';

type Foto = [keyof typeof alternativas, ImageMetadata];
interface Secao {
  id: string;
  area: Area;
  resumo: string;
  fotos: [Foto, Foto, Foto];
  destaque?: { titulo: string; texto: string };
}

export const introducao = 'No Centro Lulu Sorriso, em Brumadinho, o projeto Mudando Vidas reúne crianças, jovens e famílias em atividades gratuitas.';

export const secoes: Secao[] = [
  {
    id: 'esporte', area: areas[0],
    resumo: 'No campo e na quadra, a comunidade se reúne para jogar em equipe, praticar artes marciais e explorar o movimento pela dança.',
    fotos: [['capoeira', capoeira], ['multiesportes-quadra', futebol], ['jiu-jitsu', extra0]],
  },
  {
    id: 'cultura-e-convivencia', area: areas[1],
    resumo: 'As famílias do bairro se encontram para celebrar aniversários, compartilhar tradições e participar das festas da comunidade. O festival de pipas inclui uma palestra sobre o risco do cerol.',
    fotos: [['arraia', arraia], ['festival-de-pipas', pipas], ['eventos-culturais', extra1]],
  },
  {
    id: 'saude', area: areas[2],
    resumo: 'Em parceria com a Secretaria de Saúde, a associação promove o cuidado com a saúde e a prática de exercícios físicos.',
    fotos: [['exercicio-fisico', exercicio], ['saude-afericao-pressao', pressao], ['saude-massoterapia', extra2]],
  },
  {
    id: 'apoio-social', area: areas[3],
    resumo: 'Nas rodas de conversa e reuniões comunitárias, as famílias compartilham experiências e falam sobre as necessidades do bairro.',
    fotos: [['escuta-ativa', escuta], ['reuniao-comunitaria', reuniao], ['grupo-comunidade', extra3]],
  },
  {
    id: 'educacao-e-prevencao', area: areas[4],
    resumo: 'A associação trabalha em parceria com a escola do bairro em ações educativas e de prevenção.',
    fotos: [['atividades-socioeducativas', extra4], ['proerd-palestra', proerd], ['todos-contra-drogas-2', prevencao]],
    destaque: {
      titulo: 'Todos Contra as Drogas',
      texto: 'O projeto nasceu em 2007 com crianças de José Henriques e Soares. A prática de esportes é o caminho escolhido para prevenir o uso de drogas.',
    },
  },
  {
    id: 'meio-ambiente-e-alimentacao', area: areas[5],
    resumo: 'No quintal do Centro Lulu Sorriso, a comunidade aprende a cuidar da terra e a cultivar alimentos.',
    fotos: [['colheita', colheita], ['horta-com-escola', plantio], ['horta-agroecologica', extra5]],
    destaque: {
      titulo: 'Horta agroecológica',
      texto: 'Do plantio à colheita, a horta é um espaço de educação ambiental. As verduras colhidas também são doadas à comunidade.',
    },
  },
];
