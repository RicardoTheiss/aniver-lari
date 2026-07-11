// Script de pré-processamento do Contexto.
//
// Roda LOCALMENTE (fora do navegador), uma única vez, antes de jogar.
// Gera src/data/contextoRanking.json com o ranking de proximidade entre
// a palavra secreta e todo o vocabulário em src/data/contextoVocabulary.ts.
//
// Como rodar:
//   node scripts/precompute-contexto.mjs
//
// Na primeira execução, o modelo (~470MB, multilíngue) é baixado do
// Hugging Face e fica em cache localmente — as próximas execuções são
// bem mais rápidas. É necessário ter conexão com a internet.
//
// Se você trocar a palavra secreta ou o vocabulário, rode este script
// de novo para regenerar o ranking.

import { pipeline } from "@xenova/transformers";
import { writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ATENÇÃO: mantenha esta palavra em sincronia com o que o jogo espera
// (data/contextoStages.ts). Se mudar aqui, mude lá também.
const SECRET_WORD = "vida";

const MODEL_NAME = "Xenova/paraphrase-multilingual-MiniLM-L12-v2";

function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function normalizeForCompare(word) {
  return word
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .trim();
}

/**
 * Lê o array de vocabulário diretamente do arquivo .ts como texto,
 * em vez de importá-lo (Node não importa .ts nativamente sem um
 * loader extra). Uma extração simples por regex é suficiente aqui,
 * já que o arquivo é só um array plano de strings.
 */
function readVocabulary() {
  const filePath = path.join(__dirname, "../src/data/contextoVocabulary.ts");
  const source = readFileSync(filePath, "utf-8");
  const matches = [...source.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  return [...new Set(matches)];
}

async function main() {
  console.log(`Carregando modelo "${MODEL_NAME}"...`);
  console.log("(Na primeira vez isso baixa o modelo da internet — pode demorar um pouco.)");

  const extractor = await pipeline("feature-extraction", MODEL_NAME);

  async function embed(text) {
    const output = await extractor(text, { pooling: "mean", normalize: true });
    return Array.from(output.data);
  }

  console.log(`Gerando embedding da palavra secreta: "${SECRET_WORD}"...`);
  const secretEmbedding = await embed(SECRET_WORD);

  const vocabulary = readVocabulary();
  console.log(`Gerando embeddings de ${vocabulary.length} palavras do vocabulário...`);

  const results = [];
  for (let i = 0; i < vocabulary.length; i++) {
    const word = vocabulary[i];
    const embedding = await embed(word);
    const similarity = cosineSimilarity(secretEmbedding, embedding);
    results.push({ word, similarity });
    if ((i + 1) % 25 === 0 || i === vocabulary.length - 1) {
      console.log(`  ${i + 1}/${vocabulary.length}`);
    }
  }

  results.sort((a, b) => b.similarity - a.similarity);

  const ranking = {};
  results.forEach((entry, index) => {
    const key = normalizeForCompare(entry.word);
    ranking[key] = { rank: index + 1, similarity: entry.similarity };
  });

  const output = {
    secretWord: SECRET_WORD,
    secretEmbedding,
    modelName: MODEL_NAME,
    ranking,
  };

  const outputPath = path.join(__dirname, "../src/data/contextoRanking.json");
  writeFileSync(outputPath, JSON.stringify(output), "utf-8");

  console.log(`\nPronto! Ranking salvo em ${outputPath}`);
  console.log(`Palavra secreta: "${SECRET_WORD}" | ${vocabulary.length} palavras no ranking.`);
}

main().catch((err) => {
  console.error("Erro ao gerar o ranking do Contexto:");
  console.error(err);
  process.exit(1);
});
