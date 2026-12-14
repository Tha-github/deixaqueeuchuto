export const emBreve = {
  situacao: 'Em breve',
  atividades: ['Voleibol', 'Pilates', 'Academia comunitária', 'Informática', 'Biblioteca comunitária'],
} as const;
export type AtividadePrevista = typeof emBreve.atividades[number];
