// ═══════════════════════════════════════════
//  LOCATIONS — Cenários navegáveis do mundo
// ═══════════════════════════════════════════

export const LOCATIONS = {
  dormitory: {
    name: 'Dormitório',
    icon: '🛏️',
    description: 'Seu quarto na academia. Simples, mas acolhedor. Uma janela dá para o jardim e a luz da lua entra suavemente.',
    bgClass: 'bg-dormitory',
    mapPos: { x: 15, y: 50 },
    // Ações especiais do dormitório (não usa ação)
    dormActions: ['mirror', 'save', 'wardrobe'],
    activity: null,  // Sem treino aqui
  },
  hallway: {
    name: 'Corredor Principal',
    icon: '🏛️',
    description: 'O corredor central da academia. Tochas mágicas flutuam entre arcos de pedra antiga, iluminando retratos de bruxas lendárias.',
    bgClass: 'bg-hallway',
    mapPos: { x: 40, y: 50 },
    activity: {
      name: 'Praticar Feitiços',
      icon: '✨',
      skill: 'magia',
      description: 'Treinar feitiços básicos no corredor amplo.',
      minigameId: 0,  // Círculo Mágico
    },
  },
  library: {
    name: 'Biblioteca',
    icon: '📚',
    description: 'Estantes do chão ao teto, velas que flutuam sozinhas entre livros antigos. O cheiro de pergaminho e magia paira no ar silencioso.',
    bgClass: 'bg-library',
    mapPos: { x: 70, y: 25 },
    activity: {
      name: 'Estudar',
      icon: '📖',
      skill: 'leitura',
      description: 'Ler tomos antigos para expandir seu conhecimento.',
      minigameId: 0,  // Reutiliza Círculo Mágico por enquanto
    },
  },
  garden: {
    name: 'Jardim',
    icon: '🌿',
    description: 'Flores que brilham à noite, ervas com nomes impossíveis. A Flor da Lua repousa no centro, aguardando intenção pura.',
    bgClass: 'bg-garden',
    mapPos: { x: 70, y: 75 },
    activity: {
      name: 'Colher Ervas',
      icon: '🌱',
      skill: 'herbalismo',
      description: 'Praticar o reconhecimento e colheita de ingredientes mágicos.',
      minigameId: 1,  // Poção Lunar
    },
  },
  rooftop: {
    name: 'Terraço',
    icon: '🌙',
    description: 'No topo da torre mais alta. A cidade inteira se abre abaixo — como uma constelação no chão. O vento carrega sussurros de magia.',
    bgClass: 'bg-rooftop',
    mapPos: { x: 90, y: 50 },
    activity: {
      name: 'Meditar',
      icon: '🧘',
      skill: 'foco',
      description: 'Concentrar a mente olhando as estrelas para aumentar seu foco.',
      minigameId: 2,  // Leitura Estelar
    },
  },
  arena: {
    name: 'Arena',
    icon: '⚔️',
    description: 'Um espaço circular selado por runas antigas. Aqui, estudantes treinam combate em duelos controlados. O chão ainda guarda marcas de batalhas passadas.',
    bgClass: 'bg-arena',
    mapPos: { x: 50, y: 85 },
    arena: true,   // marca especial para o map.js
    activity: null,
  },
};

/**
 * Retorna lista de todos os IDs de locais (mapa aberto, todos acessíveis).
 */
export function getAllLocationIds() {
  return Object.keys(LOCATIONS);
}

/**
 * Retorna true sempre que o local existe (mapa aberto = sem restrição).
 */
export function canTravelTo(locId) {
  return locId in LOCATIONS;
}
