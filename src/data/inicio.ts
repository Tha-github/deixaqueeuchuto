import { areas } from './atividades';
import { historia } from './historia';
import capoeira from '../assets/fotos/capoeira.jpg';
import festa from '../assets/fotos/arraia.jpg';
import saude from '../assets/fotos/saude-afericao-pressao.jpg';
import escuta from '../assets/fotos/escuta-ativa.jpg';
import escola from '../assets/fotos/atividades-socioeducativas.jpg';
import horta from '../assets/fotos/horta-com-escola.jpg';

export const apresentacao = {
  resumo: 'Em Brumadinho, apoiamos famílias e oferecemos atividades gratuitas de esporte, cultura, educação e saúde.',
  finalidade: [
  "A Associação Família Voluntária Deixa Que Eu Chuto nasceu do sonho de um grupo de amigos e voluntários que se uniram para reduzir a fome e a miséria de famílias da periferia de Brumadinho.",
  "Nossa finalidade é promover ações de assistência social, saúde, cultura, meio ambiente e educação, além do atendimento e da defesa dos direitos da criança, do adolescente, do jovem e de seus familiares, de forma universal, gratuita e planejada, sem distinção de raça, sexo, crença política ou religião.",
  "No Centro Social, Cultural e Esportivo Luiz de Oliveira Silva, o \"Lulu Sorriso\", em José Henriques, esse propósito ganha vida com esporte, cultura e convivência, cuidado com a saúde, apoio social, prevenção ao uso de drogas e uma horta agroecológica."
],
  jogo: 'Em 16 de março de 2004, um grupo de amigos jogou no campo do Canto do Rio para ajudar um morador de Marques. Quando perguntaram o nome do time, Ednei respondeu “Deixa Que Eu Chuto”.',
  reformas: 'Com a mobilização, os amigos reformaram e doaram uma cadeira de rodas. Na entrega de outra cadeira, no Tejuco, perceberam que o morador não conseguia entrar em casa com ela. A equipe adaptou o acesso e deu início às reformas solidárias.',
  centro: 'No bairro José Henriques, o Centro Social, Cultural e Esportivo Luiz de Oliveira Silva reúne a comunidade para atividades gratuitas do projeto Mudando Vidas. No quintal, a horta agroecológica é espaço de educação ambiental, colheita e doação de verduras.',
};

export const projetos = [
  { area: areas[0], foto: capoeira, id: 'capoeira', texto: 'Do futebol à capoeira, passando pelo futsal, jiu-jítsu, dança e treinamento funcional.' },
  { area: areas[1], foto: festa, id: 'arraia', texto: 'O Arraiá, a Festa da Família e o festival de pipas aproximam as famílias do bairro.' },
  { area: areas[2], foto: saude, id: 'saude-afericao-pressao', texto: 'Aferição de pressão arterial, massoterapia e exercícios físicos.' },
  { area: areas[3], foto: escuta, id: 'escuta-ativa', texto: 'Escuta ativa, rodas de conversa, acompanhamento psicológico e assistência social.' },
  { area: areas[4], foto: escola, id: 'atividades-socioeducativas', texto: 'Atividades socioeducativas, parceria com a escola do bairro e ações de prevenção.' },
  { area: areas[5], foto: horta, id: 'horta-com-escola', texto: 'Na horta, a comunidade planta, colhe e compartilha verduras.' },
] as const;

export const marcos = [
  ['2004', 'Uma cadeira de rodas reformada e entregue a um morador de Marques.'],
  [historia[3].periodo, 'Crianças de José Henriques e Soares começaram a praticar esportes no projeto Todos Contra as Drogas.'],
  [historia[4].periodo, historia[4].relato],
  [historia[5].periodo, 'Início do projeto Mudando Vidas e da construção do Centro Lulu Sorriso.'],
] as const;
