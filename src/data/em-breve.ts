export const emBreve = {
  situacao: 'Em breve',
  atividades: ['Voleibol', 'Academia comunitária', 'Pilates', 'Informática', 'Biblioteca comunitária'],
} as const;
export type AtividadePrevista = typeof emBreve.atividades[number];
