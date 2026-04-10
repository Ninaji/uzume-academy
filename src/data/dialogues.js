// ═══════════════════════════════════════════
//  DIALOGUES — Banco de diálogos contextuais
// ═══════════════════════════════════════════
//
//  Estrutura: DIALOGUES[local][período] = array de blocos
//  Cada bloco tem: minAffection, lines[], choices[]
//  O sistema seleciona o bloco com maior minAffection que
//  o jogador atende, garantindo progressão de diálogo.

export const DIALOGUES = {

  // ─────── BIBLIOTECA ───────
  library: {
    0: [ // Manhã
      {
        id: 'lib_manha_0',
        minAffection: 0,
        lines: [
          { char: 'Uzume', text: 'Ah, você também acorda cedo para estudar?' },
          { char: 'Uzume', text: 'Esse tomo aqui é sobre encantamentos de proteção. Quer dar uma olhada?' },
        ],
        choices: [
          { text: '"Claro, me mostra!"', affection: 1 },
          { text: '"Talvez depois. Só estou explorando."', affection: 0 },
        ],
      },
      {
        id: 'lib_manha_1',
        minAffection: 3,
        lines: [
          { char: 'Uzume', text: 'Você de novo? Está virando hábito.' },
          { narrator: true, italic: true, text: 'Ela sorri de leve, sem tirar os olhos do livro.' },
          { char: 'Uzume', text: 'Senta aqui. Descobri um feitiço interessante ontem à noite.' },
        ],
        choices: [
          { text: '"O que ele faz?"', affection: 2 },
          { text: '"Você ficou acordada até tarde estudando?"', affection: 1 },
        ],
      },
      {
        id: 'lib_manha_2',
        minAffection: 6,
        lines: [
          { narrator: true, italic: true, text: 'Uzume já reservou um lugar ao lado dela. Sem precisar perguntar.' },
          { char: 'Uzume', text: 'Olha isso — "Quando dois conjuradores leem o mesmo livro, a magia se amplifica."' },
          { char: 'Uzume', text: 'Vamos testar?' },
        ],
        choices: [
          { text: '"Com certeza."', affection: 2 },
          { text: '"Isso parece perigoso..."', affection: 1 },
        ],
      },
    ],
  },

  // ─────── JARDIM ───────
  garden: {
    1: [ // Dia
      {
        id: 'garden_dia_0',
        minAffection: 0,
        lines: [
          { char: 'Uzume', text: 'As plantinhas precisam de atenção. Mais do que as pessoas, às vezes.' },
          { narrator: true, italic: true, text: 'Ela rega uma flor prateada com cuidado.' },
          { char: 'Uzume', text: 'Esta é a Flor da Lua. Já te falei sobre ela?' },
        ],
        choices: [
          { text: '"Ela é linda. Posso tocar?"', affection: 1 },
          { text: '"Você cuida de todas as plantas aqui?"', affection: 1 },
        ],
      },
      {
        id: 'garden_dia_1',
        minAffection: 3,
        lines: [
          { char: 'Uzume', text: 'A Flor da Lua está mais brilhante hoje.' },
          { narrator: true, italic: true, text: 'Ela olha para você com uma expressão curiosa.' },
          { char: 'Uzume', text: 'Será que é por causa da sua visita?' },
        ],
        choices: [
          { text: '"Ou talvez seja por sua causa."', affection: 2 },
          { text: '"Coincidência, provavelmente."', affection: 0 },
        ],
      },
      {
        id: 'garden_dia_2',
        minAffection: 6,
        lines: [
          { narrator: true, italic: true, text: 'Uzume está sentada entre as flores, de olhos fechados. Quando percebe você, abre um sorriso raro.' },
          { char: 'Uzume', text: 'Sabe, esse jardim costumava ser meu esconderijo secreto.' },
          { char: 'Uzume', text: 'Mas acho que não me importo de dividir.' },
        ],
        choices: [
          { text: '"Obrigada por confiar em mim."', affection: 2 },
          { text: '"Prometo cuidar bem dele."', affection: 1 },
        ],
      },
    ],
  },

  // ─────── CORREDOR ───────
  hallway: {
    2: [ // Tarde
      {
        id: 'hall_tarde_0',
        minAffection: 0,
        lines: [
          { narrator: true, italic: true, text: 'Uzume anda pelo corredor com um livro sob o braço, distraída.' },
          { char: 'Uzume', text: 'Ah— foi mal, quase te atropelei.' },
          { char: 'Uzume', text: 'Estava pensando num feitiço. Acontece.' },
        ],
        choices: [
          { text: '"Que feitiço?"', affection: 1 },
          { text: '"Cuidado por onde anda!"', affection: 0 },
        ],
      },
      {
        id: 'hall_tarde_1',
        minAffection: 3,
        lines: [
          { char: 'Uzume', text: 'Ei. Estava te procurando.' },
          { narrator: true, italic: true, text: 'Ela para ao seu lado com uma naturalidade inesperada.' },
          { char: 'Uzume', text: 'Queria te mostrar uma coisa. Mas... fica pra depois.' },
        ],
        choices: [
          { text: '"Me conta agora!"', affection: 1 },
          { text: '"Tudo bem, eu espero."', affection: 2 },
        ],
      },
      {
        id: 'hall_tarde_2',
        minAffection: 6,
        lines: [
          { char: 'Uzume', text: 'Sabia que ia te encontrar aqui.' },
          { narrator: true, italic: true, text: 'Ela caminha ao seu lado sem que você precise convidá-la.' },
          { char: 'Uzume', text: 'É estranho. Antes eu sempre andava sozinha.' },
          { char: 'Uzume', text: '...Não estou reclamando.' },
        ],
        choices: [
          { text: '"Eu também gosto da sua companhia."', affection: 2 },
          { text: '"Heh, acostuma."', affection: 1 },
        ],
      },
    ],
  },

  // ─────── TERRAÇO ───────
  rooftop: {
    3: [ // Noite
      {
        id: 'roof_noite_0',
        minAffection: 0,
        lines: [
          { narrator: true, italic: true, text: 'Uzume está no terraço, olhando para o céu estrelado.' },
          { char: 'Uzume', text: 'O céu está limpo hoje.' },
          { char: 'Uzume', text: 'Minha avó dizia que cada estrela é uma história que alguém esqueceu.' },
        ],
        choices: [
          { text: '"Que pensamento bonito."', affection: 1 },
          { text: '"Voce vem aqui toda noite?"', affection: 1 },
        ],
      },
      {
        id: 'roof_noite_1',
        minAffection: 3,
        lines: [
          { char: 'Uzume', text: 'Ah, você veio.' },
          { narrator: true, italic: true, text: 'Algo na forma como ela diz "veio" parece aliviado.' },
          { char: 'Uzume', text: 'Senta aqui. A vista é melhor desse lado.' },
          { char: 'Uzume', text: '...É bom ter companhia.' },
        ],
        choices: [
          { text: '"Sempre que quiser."', affection: 2 },
          { text: '"O céu é mesmo bonito daqui."', affection: 1 },
        ],
      },
      {
        id: 'roof_noite_2',
        minAffection: 6,
        lines: [
          { narrator: true, italic: true, text: 'Uzume está sentada na beirada, balançando os pés. Quando vê você, seus olhos brilham — não é magia.' },
          { char: 'Uzume', text: 'Sabe... tem uma constelação que eu nunca mostrei pra ninguém.' },
          { char: 'Uzume', text: 'Minha avó a chamava de "O Laço."' },
          { char: 'Uzume', text: 'Ela aparece quando duas pessoas... compartilham algo verdadeiro.' },
        ],
        choices: [
          { text: '"Me mostra."', affection: 2 },
          { text: '"...Eu estou vendo ela agora."', affection: 3 },
        ],
      },
    ],
  },

  // ─────── DORMITÓRIO ───────
  dormitory: {
    4: [ // Madrugada (uzume dormindo — sem diálogo real)
      {
        id: 'dorm_madrugada_0',
        minAffection: 0,
        lines: [
          { narrator: true, italic: true, text: 'O dormitório está silencioso. Uzume deve estar dormindo no quarto dela.' },
          { narrator: true, text: 'Talvez seja melhor descansar e esperar o amanhecer.' },
        ],
        choices: [],
      },
    ],
  },
};

/**
 * Retorna o melhor bloco de diálogo para o contexto dado.
 * Seleciona o bloco com maior minAffection que o jogador atende.
 *
 * @param {string} location - ID do local
 * @param {number} period - Período do dia (0-4)
 * @param {number} affection - Nível de afinidade atual
 * @returns {object|null} Bloco de diálogo ou null
 */
export function getDialogue(location, period, affection) {
  const locDialogues = DIALOGUES[location];
  if (!locDialogues) return null;

  const periodDialogues = locDialogues[period];
  if (!periodDialogues || periodDialogues.length === 0) return null;

  // Filtra por minAffection e pega o de maior requisito
  const eligible = periodDialogues
    .filter(d => affection >= d.minAffection)
    .sort((a, b) => b.minAffection - a.minAffection);

  return eligible.length > 0 ? eligible[0] : periodDialogues[0];
}

/**
 * Diálogos genéricos quando Uzume está no local mas NÃO é o período
 * principal dela (ex: ela aparece no jardim de manhã, mas schedule diz dia).
 * Isso não acontece no design atual, mas serve de fallback.
 */
export const GENERIC_DIALOGUES = [
  {
    minAffection: 0,
    lines: [
      { char: 'Uzume', text: 'Hm? Ah, oi.' },
      { char: 'Uzume', text: 'Estou meio ocupada agora, mas... tudo bem.' },
    ],
    choices: [
      { text: '"Desculpa atrapalhar."', affection: 0 },
      { text: '"Só queria te ver."', affection: 1 },
    ],
  },
];
