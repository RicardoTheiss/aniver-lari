/**
 * Palavras especiais do relacionamento que sobrescrevem manualmente a
 * posição no ranking — independente do que o modelo de similaridade
 * calcularia naturalmente. Quanto MENOR o número, mais perto da
 * palavra secreta ("vida").
 *
 * Edite livremente: adicione apelidos, lugares, datas ou qualquer
 * palavra que mereça ficar "perto" por motivos pessoais, não
 * estatísticos. As posições abaixo são só sugestões de ponto de
 * partida — ajuste a ordem como preferir. A busca ignora acentos e
 * maiúsculas/minúsculas automaticamente.
 */
export const CONTEXTO_OVERRIDES: Record<string, number> = {
  tchuco: 1,
  vidoca: 2,
  chale: 3, // "chalé" também funciona — a comparação ignora acento
  apolo: 4,
  totoso: 5,
  oasis: 6,
  praia: 7,
  wonderwall: 8,
  strogonoff: 9,
};
