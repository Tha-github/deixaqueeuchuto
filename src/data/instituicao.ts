import { nome } from './site';

export const instituicao = {
  nome,
  cnpj: '18.363.853/0001-53',
  projeto: 'Mudando Vidas',
  centro: 'Centro Social, Cultural e Esportivo Luiz de Oliveira Silva, “Lulu Sorriso”',
  frase: 'Transformar vidas é o maior legado que podemos deixar.',
  origem: 'A associação nasceu do sonho de amigos e voluntários que se uniram para reduzir a fome e a miséria de famílias da periferia de Brumadinho.',
  finalidade: 'Promover ações de assistência social, saúde, cultura, meio ambiente e educação, além de atender e defender os direitos de crianças, adolescentes, jovens e seus familiares, de forma universal, gratuita e planejada, sem distinção de raça, sexo, crença política ou religião.',
  citacao: {
    texto: 'O mundo será melhor não se as pessoas ficarem mais ricas e sim se houver mais igualdade social.',
    atribuidaA: 'Zilda Arns',
  },
} as const;

export type Instituicao = typeof instituicao;
