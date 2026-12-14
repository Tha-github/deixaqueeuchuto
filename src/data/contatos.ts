import { instituicao } from './instituicao';

export const contatos = {
  enderecos: {
    centroSocialEsportivo: 'Rua Francisco de Almeida, nº 30, José Henriques, Brumadinho/MG, CEP 32483-170',
    sedeAdministrativa: 'Rua Presidente Vargas, nº 381, sala B, Centro, Brumadinho/MG, CEP 32480-002',
  },
  emails: ['instituicao@familiavoluntaria.com.br', 'deixaqueeuchuto03@outlook.com'],
  instagram: 'https://www.instagram.com/associacao.deixaqueeuchuto',
  pix: { tipo: 'CNPJ', chave: instituicao.cnpj },
} as const;

export type Contatos = typeof contatos;

export const assuntos = {
  voluntariado: 'Quero ser voluntário',
  parceria: 'Quero ser parceiro',
  visita: 'Visita ao Centro Social',
  atividades: 'Projetos e atividades',
  doacao: 'Doação',
  outro: 'Outro assunto',
} as const;

const destino = encodeURIComponent(contatos.enderecos.centroSocialEsportivo);
export const mapa = {
  rota: 'https://www.google.com/maps/dir/?api=1&destination=' + destino,
  incorporado: 'https://www.google.com/maps?q=' + destino + '&output=embed',
};
