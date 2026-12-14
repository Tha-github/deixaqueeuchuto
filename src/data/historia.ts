export interface Marco {
  periodo: string;
  titulo: string;
  relato: string;
}

export const fonteHistoria = 'Ednei Cândido Rodrigues';
export const historia = [
  {
    periodo: '16/03/2004',
    titulo: 'O jogo que deu nome ao time',
    relato: 'Amigos e colegas de empresa que já atuavam como voluntários em Brumadinho organizaram um jogo no campo do Canto do Rio contra o Panelinha, do voluntário Eudes José. Quando perguntaram o nome do time, Ednei respondeu “Deixa Que Eu Chuto”. A mobilização permitiu reformar uma cadeira de rodas e doá-la a um morador de Marques.',
  },
  {
    periodo: 'Em seguida',
    titulo: 'Reformas solidárias',
    relato: 'Ao entregar outra cadeira de rodas a um paciente do Tejuco, a equipe percebeu que a casa não tinha acesso para cadeirante e fez a reforma. Assim começaram as reformas solidárias.',
  },
  {
    periodo: 'Ao longo dos anos',
    titulo: 'Apoio à comunidade',
    relato: 'O grupo tornou-se referência na doação de alimentos, roupas e remédios e no apoio a eventos em escolas e organizações não governamentais.',
  },
  {
    periodo: '2007',
    titulo: 'Todos Contra as Drogas',
    relato: 'Diante da vulnerabilidade social, da criminalidade e do uso de drogas, o projeto começou com a prática de esportes por crianças de José Henriques e Soares.',
  },
  {
    periodo: '2014',
    titulo: 'Dez anos',
    relato: 'O ex-jogador Marques participou da comemoração dos dez anos.',
  },
  {
    periodo: 'A partir de 2020',
    titulo: 'Mudando Vidas',
    relato: 'Começaram o projeto Mudando Vidas e a construção do Centro Social, Cultural e Esportivo Luiz de Oliveira Silva, conhecido como “Lulu Sorriso”, com atividades gratuitas, quintal e horta agroecológica.',
  },
] as const satisfies readonly Marco[];

export const relatoEdnei = [
  'No início de 2004, eu e alguns amigos nos reunimos para ajudar um morador da comunidade de Marques. Ele precisava de uma cadeira de rodas. Trabalhávamos na mesma empresa e já fazíamos trabalho voluntário juntos em Brumadinho.',
  'Para arrecadar os recursos, marcamos um jogo no campo do Canto do Rio contra o Panelinha, time do nosso amigo e voluntário Eudes José. Perguntaram qual era o nome do nosso time. Eu, Ednei Cândido Rodrigues, respondi “Deixa Que Eu Chuto”.',
  'O jogo foi no dia 16 de março de 2004. Arrecadamos o suficiente para reformar e doar a cadeira de rodas. E o time não parou mais.',
  'Na sequência, conseguimos outra cadeira para um paciente do Tejuco. Na hora da entrega, vimos que a casa não tinha acesso para cadeirantes. A equipe se mobilizou e fez a reforma. Foi assim que começaram as reformas solidárias.',
  'Com o passar dos anos, fomos atendendo às necessidades da comunidade. Tornamo-nos referência nas doações de alimentos, roupas e remédios e no apoio a eventos em escolas e organizações não governamentais.',
] as const;

export const linhaDoTempo = [
  { periodo: '2004', titulo: 'O primeiro jogo', relato: 'A partida no Canto do Rio ajudou a financiar a reforma e a doação de uma cadeira de rodas.' },
  { ...historia[3], relato: 'O projeto nasceu com crianças de José Henriques e Soares e usa o esporte na prevenção do uso de drogas.' },
  historia[4],
  { ...historia[5], periodo: '2020', relato: 'A partir desse ano, começaram o projeto Mudando Vidas e a construção do Centro Lulu Sorriso.' },
  { periodo: 'Hoje', titulo: 'Atividades gratuitas', relato: 'A comunidade participa de atividades esportivas, culturais e educativas, recebe apoio social e cultiva a horta agroecológica.' },
] as const satisfies readonly Marco[];
