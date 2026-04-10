// ═══════════════════════════════════════════
//  EVENTS DATA — Definição de eventos condicionais
// ═══════════════════════════════════════════
//
//  Cada evento tem:
//    id         — identificador único
//    location   — onde acontece (ID do local ou null = qualquer)
//    period     — período do dia (0-4 ou null = qualquer)
//    character  — personagem envolvido (para mostrar sprite)
//    oneTime    — se true, só acontece uma vez por save
//    conditions — requisitos mínimos para triggar
//    lines      — diálogos do evento
//    choices    — escolhas (opcional)
//    rewards    — recompensas ao completar (opcional)
//
//  Para criar um novo evento: copie um bloco, mude os campos.

export const EVENTS = [

  // ── EVENTO 1: Uzume te procura na biblioteca ──
  {
    id: 'uzume_library_secret',
    location: 'library',
    period: null,
    character: 'Uzume',
    oneTime: true,
    conditions: {
      minStars: 3,
      minDays: 2,
      minAffection: 2,
      minSkills: { leitura: 1 },
    },
    lines: [
      { narrator: true, italic: true, text: 'Quando você entra na biblioteca, Uzume está te esperando com um livro diferente. Ele brilha levemente.' },
      { char: 'Uzume', text: 'Finalmente. Eu estava esperando alguém com talento suficiente para abrir esse tomo.' },
      { char: 'Uzume', text: 'Ele exige pelo menos um nível básico de leitura mágica para ser decodificado.' },
      { narrator: true, text: 'Ela estende o livro em sua direção. As páginas parecem se mover sozinhas.' },
      { char: 'Uzume', text: '"Grimório das Marés Interiores." Ele fala sobre conexões entre conjuradores.' },
      { char: 'Uzume', text: '...Eu achei que seria interessante lermos juntas.' },
    ],
    choices: [
      { text: '"Adoraria ler com você."', affection: 3 },
      { text: '"Parece poderoso. Tem certeza?"', affection: 1 },
    ],
    rewards: {
      stars: 2,
      skills: { leitura: 1 },
    },
  },

  // ── EVENTO 2: Flor da Lua reage a você ──
  {
    id: 'garden_moonflower',
    location: 'garden',
    period: 3,  // Só à noite
    character: 'Uzume',
    oneTime: true,
    conditions: {
      minStars: 0,
      minDays: 3,
      minAffection: 4,
      minSkills: { herbalismo: 2 },
    },
    lines: [
      { narrator: true, italic: true, text: 'A Flor da Lua está brilhando mais intensamente do que o normal. Uzume já está no jardim, olhando para ela.' },
      { char: 'Uzume', text: '...Ela está reagindo a você.' },
      { char: 'Uzume', text: 'Não deveria ser possível. Não tão rápido.' },
      { narrator: true, text: 'A flor abre completamente, liberando um pólen dourado que flutua ao redor de vocês.' },
      { char: 'Uzume', text: 'Minha avó disse que isso só acontece quando...' },
      { narrator: true, italic: true, text: 'Ela para. Seus olhos refletem a luz dourada.' },
      { char: 'Uzume', text: '...Esquece. Vamos aproveitar o momento.' },
    ],
    choices: [
      { text: '"Quando o quê, Uzume?"', affection: 2 },
      { text: '"É lindo."', affection: 3 },
    ],
    rewards: {
      stars: 3,
      affection: 1,
    },
  },

  // ── EVENTO 3: Estrelas cadentes no terraço ──
  {
    id: 'rooftop_shooting_stars',
    location: 'rooftop',
    period: 4,  // Madrugada
    character: 'Uzume',
    oneTime: true,
    conditions: {
      minStars: 5,
      minDays: 5,
      minAffection: 6,
      minSkills: { foco: 3 },
    },
    lines: [
      { narrator: true, italic: true, text: 'O céu explode em uma chuva de estrelas cadentes. Você nunca viu nada assim.' },
      { char: 'Uzume', text: 'Você... está vendo isso também, certo?' },
      { narrator: true, text: 'Uzume está ao seu lado, mais perto do que o normal. Suas mãos quase se tocam.' },
      { char: 'Uzume', text: 'Dizem que cada estrela cadente carrega um desejo esquecido.' },
      { char: 'Uzume', text: 'Se pudesse pedir qualquer coisa agora... o que você pediria?' },
    ],
    choices: [
      { text: '"Para esse momento não acabar."', affection: 4 },
      { text: '"Mais tempo com você."', affection: 3 },
      { text: '"Para ser uma bruxa melhor."', affection: 1 },
    ],
    rewards: {
      stars: 5,
      skills: { foco: 2 },
    },
  },

  // ── EVENTO 4: Corredor misterioso (todos) ──
  {
    id: 'hallway_mysterious',
    location: 'hallway',
    period: null,
    character: null,
    oneTime: true,
    conditions: {
      minStars: 1,
      minDays: 1,
      minAffection: 0,
      minSkills: {},
    },
    lines: [
      { narrator: true, italic: true, text: 'Ao passar pelo corredor, você nota uma parede que parece... respirar.' },
      { narrator: true, text: 'Ao tocar a pedra, ela fica quente. Uma voz antiga ressoa em sua mente.' },
      { narrator: true, italic: true, text: '"Quem busca além do véu... encontra mais do que esperava."' },
      { narrator: true, text: 'A parede volta ao normal. Mas algo mudou dentro de você.' },
    ],
    choices: [],
    rewards: {
      stars: 1,
      skills: { magia: 1 },
    },
  },
];
