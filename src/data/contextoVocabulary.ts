/**
 * Vocabulário usado para construir o ranking de proximidade do Contexto.
 * Este é o ÚNICO vocabulário que o jogo reconhece — não há cálculo ao
 * vivo para palavras fora daqui (igual ao Contexto original: uma
 * palavra fora do dicionário mostra "palavra não encontrada").
 *
 * Quanto mais variado (temas diferentes), melhor o ranking consegue
 * distinguir "muito perto" de "muito longe" da palavra secreta.
 *
 * Este arquivo é consumido pelo script de pré-processamento
 * (scripts/precompute-contexto.mjs), não diretamente pelo jogo.
 * Palavras repetidas entre categorias são automaticamente eliminadas.
 */
export const CONTEXTO_VOCABULARY: string[] = [
  // vida, tempo, existência
  "vida", "morte", "nascimento", "tempo", "eternidade", "destino", "sonho",
  "esperança", "futuro", "passado", "presente", "memória", "lembrança",
  "infância", "juventude", "velhice", "origem", "alma", "espírito", "existência",
  "renascimento", "ciclo", "duração", "instante", "momento", "acontecimento",

  // relacionamento, amor, família
  "amor", "paixão", "carinho", "casamento", "namoro", "família", "amizade",
  "saudade", "beijo", "abraço", "coração", "ciúme", "confiança", "cumplicidade",
  "companheirismo", "lealdade", "romance", "flerte", "conquista", "compromisso",
  "mãe", "pai", "filho", "filha", "irmão", "irmã", "avó", "avô", "namorada",
  "namorado", "esposa", "marido", "criança", "bebê", "primo", "prima", "tio",
  "tia", "sogra", "sogro", "cunhado", "cunhada", "neto", "neta", "casal",
  "noivado", "noiva", "noivo", "gravidez", "adoção", "parentesco", "afeto",
  "intimidade", "ternura", "devoção", "admiração", "atração", "desejo",

  // casa, lar, cotidiano
  "casa", "lar", "quarto", "cozinha", "jardim", "janela", "porta", "cama",
  "sofá", "mesa", "cadeira", "chave", "telefone", "livro", "carta",
  "surpresa", "viagem", "mala", "estrada", "carro", "avião", "bilhete",
  "banheiro", "sala", "varanda", "quintal", "telhado", "parede", "escada",
  "armário", "espelho", "cortina", "tapete", "lâmpada", "vela", "toalha",
  "travesseiro", "cobertor", "geladeira", "fogão", "panela", "prato", "copo",
  "garfo", "faca", "colher", "guarda-chuva", "bicicleta", "moto", "ônibus",
  "trem", "barco", "mochila", "bolsa", "óculos", "relógio", "anel", "colar",

  // natureza
  "natureza", "mar", "oceano", "praia", "areia", "onda", "montanha", "floresta",
  "rio", "lago", "céu", "estrela", "lua", "sol", "nuvem", "chuva", "vento",
  "trovão", "raio", "arco-íris", "flor", "árvore", "folha", "fruta", "semente",
  "raiz", "galho", "grama", "pedra", "rocha", "cachoeira", "vale", "colina",
  "ilha", "deserto", "gelo", "neve", "nevoeiro", "orvalho", "maré", "horizonte",
  "animal", "pássaro", "gato", "cachorro", "borboleta", "abelha", "peixe",
  "cavalo", "leão", "tigre", "urso", "lobo", "coelho", "esquilo", "tartaruga",
  "golfinho", "baleia", "águia", "coruja", "formiga", "aranha",

  // emoções
  "felicidade", "tristeza", "alegria", "medo", "raiva", "ansiedade", "calma",
  "paz", "nostalgia", "gratidão", "orgulho", "vergonha", "coragem",
  "força", "fraqueza", "sorriso", "lágrima", "riso", "choro", "solidão",
  "euforia", "melancolia", "entusiasmo", "frustração", "alívio", "inveja",
  "compaixão", "empatia", "serenidade", "angústia",

  // comida
  "comida", "café", "pão", "vinho", "chocolate", "doce", "salgado", "jantar",
  "almoço", "receita", "restaurante", "sobremesa", "bolo", "sorvete",
  "queijo", "leite", "água", "suco", "cerveja", "arroz", "feijão", "carne",
  "legume", "verdura", "tempero", "sal", "açúcar", "mel", "manteiga",
  "biscoito", "torta", "pizza", "macarrão", "salada", "sopa", "churrasco",

  // trabalho, cidade, sociedade
  "trabalho", "escola", "cidade", "rua", "bairro", "escritório", "dinheiro",
  "sucesso", "esforço", "conquista", "projeto", "estudo", "profissão",
  "carreira", "amigo", "vizinho", "comunidade", "empresa", "reunião",
  "entrevista", "currículo", "salário", "aposentadoria", "faculdade",
  "universidade", "professor", "aluno", "biblioteca", "hospital", "loja",
  "mercado", "banco", "aeroporto", "estação", "praça", "parque", "museu",

  // corpo, saúde
  "corpo", "mão", "olho", "voz", "pele", "cabelo",
  "saúde", "doença", "cansaço", "energia", "descanso", "sono", "pé", "braço",
  "perna", "boca", "nariz", "orelha", "dedo", "coluna", "pulmão",
  "sangue", "osso", "músculo", "respiração", "batimento", "exercício",

  // arte, cultura
  "música", "canção", "dança", "filme", "poesia", "arte", "pintura", "foto",
  "história", "conto", "palavra", "silêncio", "conversa", "segredo", "teatro",
  "romance", "personagem", "melodia", "ritmo", "instrumento",
  "violão", "piano", "guitarra", "bateria", "cinema", "série", "novela",

  // tempo, clima, estações
  "verão", "inverno", "primavera", "outono", "manhã", "tarde", "noite",
  "madrugada", "semana", "mês", "ano", "hoje", "ontem", "amanhã", "segunda",
  "terça", "quarta", "quinta", "sexta", "sábado", "domingo", "janeiro",
  "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto",
  "setembro", "outubro", "novembro", "dezembro", "calor", "frio", "clima",

  // abstrato / filosofia
  "liberdade", "verdade", "mentira", "justiça", "sorte", "azar", "milagre",
  "mistério", "caos", "ordem", "equilíbrio", "mudança", "crescimento",
  "aprendizado", "sabedoria", "escolha", "caminho", "jornada", "propósito",
  "significado", "razão", "emoção", "consciência", "intuição", "reflexão",
  "conhecimento", "ideia", "pensamento", "opinião", "crença", "dúvida",
  "certeza", "possibilidade", "oportunidade", "desafio", "obstáculo",

  // lugares
  "campo", "sítio", "fazenda", "vila",
  "vizinhança", "região", "país", "continente", "fronteira", "capital",

  // números / cotidiano
  "número", "data", "calendário", "horário", "encontro",
  "festa", "aniversário", "celebração", "brinde", "convite",
  "comemoração", "tradição", "costume", "hábito", "rotina",

  // verbos comuns (infinitivo)
  "amar", "viver", "sonhar", "esperar", "sorrir", "chorar", "abraçar",
  "beijar", "cuidar", "proteger", "ajudar", "compartilhar", "escutar",
  "falar", "pensar", "sentir", "acreditar", "confiar", "escolher", "decidir",
  "crescer", "mudar", "aprender", "ensinar", "criar", "construir",
  "viajar", "descobrir", "explorar", "celebrar", "agradecer", "perdoar",
  "lembrar", "esquecer", "imaginar", "desejar", "conquistar", "superar",

  // adjetivos comuns
  "feliz", "triste", "forte", "fraco", "bonito", "lindo", "grande", "pequeno",
  "novo", "velho", "jovem", "quente", "frio", "doce", "amargo", "leve",
  "pesado", "rápido", "lento", "fácil", "difícil", "simples", "especial",
  "único", "eterno", "profundo", "sincero", "verdadeiro", "gentil", "calmo",
  "tranquilo", "intenso", "suave", "delicado", "corajoso", "sábio",

  // cores
  "azul", "vermelho", "verde", "amarelo", "roxo", "rosa", "branco", "preto",
  "cinza", "laranja", "dourado", "prateado", "marrom", "bege",
];
