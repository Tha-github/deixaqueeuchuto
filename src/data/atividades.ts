export interface Area {
  nome: string;
  atividades: readonly string[];
  parceria?: string;
}

export const areas = [
  {
    nome: 'Esporte',
    atividades: ['Futebol', 'Futsal', 'Multiesportes', 'Capoeira', 'Jiu-jítsu', 'Dança', 'Treinamento funcional'],
  },
  {
    nome: 'Cultura e convivência',
    atividades: ['Palestras', 'Dinâmicas', 'Eventos culturais', 'Arraiá', 'Festa da Família', 'Festival de pipas', 'Aniversariantes do mês', 'Homenagem às mulheres'],
  },
  {
    nome: 'Saúde',
    atividades: ['Aferição de pressão arterial', 'Massoterapia', 'Exercício físico'],
    parceria: 'Secretaria de Saúde',
  },
  {
    nome: 'Apoio social',
    atividades: ['Acompanhamento psicológico', 'Assistência social', 'Escuta ativa', 'Rodas de conversa', 'Reuniões comunitárias'],
  },
  {
    nome: 'Educação e prevenção',
    atividades: ['Atividades socioeducativas', 'PROERD', 'Todos Contra as Drogas'],
    parceria: 'Escola do bairro',
  },
  {
    nome: 'Meio ambiente e alimentação',
    atividades: ['Horta agroecológica', 'Colheita', 'Doação de verduras', 'Educação ambiental'],
  },
] as const satisfies readonly Area[];
