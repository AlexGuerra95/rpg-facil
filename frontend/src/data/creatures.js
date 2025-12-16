// Bestiário Oficial - Ordem Paranormal RPG v1.3
// Dados extraídos diretamente do Livro de Regras

export const CREATURES = [
  // ================= SANGUE =================
  {
    id: 'zumbi_sangue',
    name: 'Zumbi de Sangue',
    element: 'sangue',
    vd: 20,
    size: 'Médio',
    stats: { pv: 45, defense: 17, agi: 2, for: 2, int: 0, pre: 1, vig: 2 },
    attacks: [{ name: 'Garras', test: '2d20+5', damage: '1d6+5 corte' }],
    description: 'Corpo reanimado pelo Sangue. Bestial, agressivo e sente cheiro de medo.'
  },
  {
    id: 'aberracao_carne',
    name: 'Aberração de Carne',
    element: 'sangue',
    vd: 40,
    size: 'Grande',
    stats: { pv: 70, defense: 19, agi: 1, for: 3, int: 0, pre: 1, vig: 3 },
    attacks: [{ name: 'Pancada', test: '3d20+10', damage: '2d6+6 impacto' }],
    description: 'Massa deformada de múltiplos corpos fundidos em agonia.'
  },
  {
    id: 'zumbi_sangue_bestial',
    name: 'Zumbi de Sangue Bestial',
    element: 'sangue',
    vd: 100,
    size: 'Grande',
    stats: { pv: 200, defense: 23, agi: 2, for: 3, int: 0, pre: 2, vig: 3 },
    attacks: [
      { name: 'Mordida', test: '3d20+15', damage: '2d10+5 perfuração' },
      { name: 'Garras', test: '3d20+15', damage: '2d6+5 corte' }
    ],
    description: 'Versão maior e mais brutal. Se move como um predador quadrúpede.'
  },
  {
    id: 'carnical',
    name: 'Carniçal',
    element: 'sangue',
    vd: 140,
    size: 'Grande',
    stats: { pv: 280, defense: 29, agi: 2, for: 4, int: 1, pre: 2, vig: 4 },
    attacks: [
      { name: 'Mordida', test: '4d20+20', damage: '2d10+10 perfuração' },
      { name: 'Garras', test: '4d20+20', damage: '2d8+10 corte' }
    ],
    description: 'Besta de pura massa muscular e regeneração. Recupera vida ao devorar carne.'
  },
  {
    id: 'carente',
    name: 'Carente',
    element: 'sangue',
    vd: 300,
    size: 'Grande',
    stats: { pv: 700, defense: 40, agi: 4, for: 4, int: 2, pre: 3, vig: 4 },
    attacks: [
      { name: 'Garras', test: '4d20+35', damage: '2d8+20 sangue' },
      { name: 'Ferrão', test: '4d20+35', damage: '2d12+20 sangue' }
    ],
    description: 'Monstro nascido da falta de afeto. Engana vítimas imitando crianças.'
  },
  {
    id: 'aniquilacao',
    name: 'Aniquilação',
    element: 'sangue',
    vd: 380,
    size: 'Colossal',
    stats: { pv: 1200, defense: 58, agi: 4, for: 5, int: 3, pre: 4, vig: 5 },
    attacks: [
        { name: 'Garras', test: '5d20+40', damage: '4d10+30 sangue' },
        { name: 'Disparo Espinhos', test: '4d20+40', damage: '2d10+20 sangue' }
    ],
    description: 'O apocalipse encarnado. Uma das maiores criaturas já registradas.'
  },
  {
    id: 'o_diabo',
    name: 'O Diabo (Relíquia)',
    element: 'sangue',
    vd: 400,
    size: 'Médio',
    stats: { pv: 1666, defense: 66, agi: 6, for: 6, int: 6, pre: 6, vig: 6 },
    attacks: [
        { name: 'Arma Sangrenta', test: '6d20+45', damage: '2d10+50 sangue' },
        { name: 'Chifre', test: '6d20+45', damage: '2d8+50 sangue' }
    ],
    description: 'O Portador do Trono. A entidade suprema de Sangue na Realidade.'
  },

  // ================= MORTE =================
  {
    id: 'esqueleto_lodo',
    name: 'Esqueleto de Lodo',
    element: 'morte',
    vd: 20,
    size: 'Médio',
    stats: { pv: 40, defense: 14, agi: 2, for: 2, int: 0, pre: 1, vig: 1 },
    attacks: [{ name: 'Garras', test: '2d20+5', damage: '2d6+2 corte' }],
    description: 'Ossos cobertos de lodo negro. Imortal até ser queimado.'
  },
  {
    id: 'succ',
    name: 'Succ',
    element: 'morte',
    vd: 40,
    size: 'Médio',
    stats: { pv: 65, defense: 20, agi: 4, for: 2, int: 0, pre: 1, vig: 1 },
    attacks: [{ name: 'Mordida', test: '4d20+10', damage: '2d8+2 perfuração' }],
    description: 'Criatura que suga o ar dos pulmões de suas vítimas.'
  },
  {
    id: 'aracnasita',
    name: 'Aracnasita',
    element: 'morte',
    vd: 80,
    size: 'Grande',
    stats: { pv: 140, defense: 23, agi: 3, for: 2, int: 1, pre: 1, vig: 2 },
    attacks: [{ name: 'Mordida', test: '2d20+15', damage: '2d10+10 perfuração' }],
    description: 'Aranha gigante feita de lodo e ossos. Parasita suas vítimas.'
  },
  {
    id: 'sempiternal',
    name: 'Sempiternal',
    element: 'morte',
    vd: 180,
    size: 'Grande',
    stats: { pv: 400, defense: 34, agi: 2, for: 3, int: 3, pre: 3, vig: 4 },
    attacks: [
      { name: 'Pancada Temporal', test: '3d20+25', damage: '4d8+15 impacto' },
      { name: 'Distorção', test: 'DT 25', damage: 'Rebobina a rodada (Efeito)' }
    ],
    description: 'Entidade que distorce o fluxo temporal. Pode forçar a repetição de ações.'
  },
  {
    id: 'carnical_preto',
    name: 'Carniçal Preto',
    element: 'morte',
    vd: 200,
    size: 'Médio',
    stats: { pv: 400, defense: 38, agi: 4, for: 4, int: 3, pre: 3, vig: 3 },
    attacks: [{ name: 'Garra da Morte', test: '4d20+25', damage: '4d10+20 morte' }],
    description: 'Criatura inteligente e arrogante feita de lodo sobre um crânio humano.'
  },
  {
    id: 'nidere',
    name: 'Nidere',
    element: 'morte',
    vd: 320,
    size: 'Grande',
    stats: { pv: 800, defense: 50, agi: 5, for: 5, int: 3, pre: 4, vig: 5 },
    attacks: [{ name: 'Garra Invertida', test: '5d20+35', damage: '4d10+40 morte' }],
    description: 'O lobo invertido. Um predador implacável que caça em florestas.'
  },
  {
    id: 'ceifador_espiral',
    name: 'Ceifador Espiral',
    element: 'morte',
    vd: 360,
    size: 'Grande',
    stats: { pv: 1100, defense: 52, agi: 5, for: 5, int: 4, pre: 5, vig: 5 },
    attacks: [
      { name: 'Foice da Morte', test: '5d20+40', damage: '4d12+40 corte/morte' },
      { name: 'Espiral', test: 'DT 35', damage: '10d8 morte em área' }
    ],
    description: 'O arauto do fim. Sua foice corta não só a carne, mas a própria existência.'
  },
  {
    id: 'deus_da_morte',
    name: 'Deus da Morte (Relíquia)',
    element: 'morte',
    vd: 400,
    size: 'Grande',
    stats: { pv: 2000, defense: 60, agi: 6, for: 6, int: 5, pre: 5, vig: 7 },
    attacks: [{ name: 'Soco Espiral', test: '6d20+45', damage: '5d10+50 morte' }],
    description: 'A entidade do fim. Controla o tempo e o lodo. Quase indestrutível.'
  },

  // ================= CONHECIMENTO =================
  {
    id: 'existido',
    name: 'Existido',
    element: 'conhecimento',
    vd: 20,
    size: 'Médio',
    stats: { pv: 36, defense: 13, agi: 1, for: 1, int: 4, pre: 2, vig: 2 },
    attacks: [{ name: 'Pancada', test: '1d20+5', damage: '1d4+1 impacto' }],
    description: 'Uma casca vazia coberta de textos dourados, repetindo frases sem sentido.'
  },
  {
    id: 'vulto',
    name: 'Vulto',
    element: 'conhecimento',
    vd: 40,
    size: 'Médio',
    stats: { pv: 60, defense: 19, agi: 4, for: 2, int: 2, pre: 2, vig: 1 },
    attacks: [{ name: 'Toque Macabro', test: '4d20+10', damage: '2d6 conhecimento' }],
    description: 'Forma humanoide de névoa sólida. Se alimenta de sustos.'
  },
  {
    id: 'rastejador_sombrio',
    name: 'Rastejador Sombrio',
    element: 'conhecimento',
    vd: 180,
    size: 'Médio',
    stats: { pv: 300, defense: 35, agi: 5, for: 3, int: 2, pre: 3, vig: 2 },
    attacks: [
      { name: 'Lâmina de Sombra', test: '5d20+25', damage: '2d10+15 corte' },
      { name: 'Sufocamento', test: '5d20+25', damage: 'Agarrar e Sufocar' }
    ],
    description: 'Habita as sombras e se teletransporta entre elas. Quase invisível no escuro.'
  },
  {
    id: 'ocioso',
    name: 'Ocioso',
    element: 'conhecimento',
    vd: 260,
    size: 'Grande',
    stats: { pv: 390, defense: 37, agi: 1, for: 5, int: 1, pre: 5, vig: 3 },
    attacks: [{ name: 'Retaliação', test: '5d20+30', damage: '4d10+20 impacto' }],
    description: 'Sempre observa, nunca se move. Só é visto por sua vítima.'
  },
  {
    id: 'estrangeiro',
    name: 'Estrangeiro',
    element: 'conhecimento',
    vd: 340,
    size: 'Grande',
    stats: { pv: 750, defense: 50, agi: 3, for: 5, int: 5, pre: 5, vig: 3 },
    attacks: [
        { name: 'Toque Sutil', test: '5d20+35', damage: '4d8+10 conhecimento' },
        { name: 'Rajada Psíquica', test: '5d20+35', damage: '4d10+20 conhecimento' }
    ],
    description: 'Entidade alienígena que busca compreender e dominar a mente humana.'
  },
  {
    id: 'mascara_desespero',
    name: 'Máscara do Desespero (Relíquia)',
    element: 'conhecimento',
    vd: 400,
    size: 'Minúsculo',
    stats: { pv: 1200, defense: 55, agi: 4, for: 4, int: 6, pre: 6, vig: 5 },
    attacks: [{ name: 'Reescrever Realidade', test: 'DT 45', damage: '10d6 mental + 10d6 conhec.' }],
    description: 'A Magistrada. Onisciente e capaz de reescrever a própria realidade.'
  },

  // ================= ENERGIA =================
  {
    id: 'anarquico',
    name: 'Anárquico',
    element: 'energia',
    vd: 20,
    size: 'Médio',
    stats: { pv: 30, defense: 21, agi: 3, for: 2, int: 0, pre: 0, vig: 1 },
    attacks: [{ name: 'Pancada Errática', test: '2d20+5', damage: '2d12 impacto' }],
    description: 'Ser de energia caótica com movimentos imprevisíveis e pele translúcida.'
  },
  {
    id: 'perturbado_energia',
    name: 'Perturbado de Energia',
    element: 'energia',
    vd: 40,
    size: 'Médio',
    stats: { pv: 60, defense: 19, agi: 4, for: 1, int: 0, pre: 0, vig: 0 },
    attacks: [{ name: 'Toque Plasmático', test: '4d20+10', damage: '2d12 energia' }],
    description: 'Alma enlouquecida transformada em plasma instável e confuso.'
  },
  {
    id: 'ciborgue',
    name: 'Ciborgue',
    element: 'energia',
    vd: 80,
    size: 'Grande',
    stats: { pv: 160, defense: 25, agi: 3, for: 3, int: 2, pre: 2, vig: 3 },
    attacks: [
        { name: 'Braço Laminado', test: '3d20+10', damage: '1d12+10 corte' },
        { name: 'Canhão', test: '3d20+10', damage: '4d12+5 energia' }
    ],
    description: 'Fusão grotesca de carne e tecnologia, movido a energia paranormal.'
  },
  {
    id: 'tempestuoso',
    name: 'Tempestuoso',
    element: 'energia',
    vd: 160,
    size: 'Grande',
    stats: { pv: 320, defense: 30, agi: 4, for: 2, int: 1, pre: 3, vig: 3 },
    attacks: [
      { name: 'Relâmpago', test: 'DT 25', damage: '6d6 energia (Alcance Médio)' },
      { name: 'Pancada Trovão', test: '4d20+20', damage: '2d8+10 impacto' }
    ],
    description: 'Uma nuvem viva de tempestade e caos. Eletrocuta quem se aproxima.'
  },
  {
    id: 'viajante',
    name: 'Viajante',
    element: 'energia',
    vd: 200,
    size: 'Médio',
    stats: { pv: 360, defense: 34, agi: 4, for: 2, int: 3, pre: 4, vig: 2 },
    attacks: [{ name: 'Pancada', test: '4d20+15', damage: '2d12+10 impacto' }],
    description: 'Entidade que viaja através de fotos e telas. Invisível a olho nu.'
  },
  {
    id: 'aberracao_energia',
    name: 'Aberração de Energia',
    element: 'energia',
    vd: 240,
    size: 'Enorme',
    stats: { pv: 550, defense: 38, agi: 5, for: 3, int: 1, pre: 4, vig: 4 },
    attacks: [
      { name: 'Raio Desintegrador', test: 'DT 30', damage: '8d8 energia (Linha)' },
      { name: 'Golpe Cintilante', test: '5d20+30', damage: '3d10+20 energia' }
    ],
    description: 'Entidade instável que muda suas resistências a cada rodada. Brilha intensamente.'
  },
  {
    id: 'anfitriao',
    name: 'Anfitrião (Relíquia)',
    element: 'energia',
    vd: 400,
    size: 'Médio',
    stats: { pv: 1413, defense: 59, agi: 7, for: 5, int: 6, pre: 6, vig: 5 },
    attacks: [{ name: 'Corte Caótico', test: '7d20+45', damage: '3d12+20 energia' }],
    description: 'A encarnação do Caos. Apresentador de jogos mortais e realidades insanas.'
  },

  // ================= MEDO / REALIDADE =================
  {
    id: 'degolificada',
    name: 'Degolificada',
    element: 'medo', // Possui elementos variados, mas é baseada no Medo
    vd: 320,
    size: 'Médio',
    stats: { pv: 850, defense: 45, agi: 3, for: 5, int: 3, pre: 4, vig: 4 },
    attacks: [{ name: 'Pancada', test: '5d20+35', damage: '8d8+20 impacto' }],
    description: 'Figura flutuante com longos cabelos negros. Imune a dano até resolver seu enigma.'
  },
  {
    id: 'policial',
    name: 'Policial / Segurança',
    element: 'medo', // Neutro
    vd: 20,
    size: 'Médio',
    stats: { pv: 15, defense: 19, agi: 2, for: 2, int: 1, pre: 1, vig: 2 },
    attacks: [
      { name: 'Pistola', test: '2d20+5', damage: '1d12+5 balístico' },
      { name: 'Cassetete', test: '2d20+5', damage: '1d8+7 impacto' }
    ],
    description: 'Agente da lei, treinado mas sem conhecimento paranormal.'
  },
  {
    id: 'cultista_iniciado',
    name: 'Cultista Iniciado',
    element: 'medo', // Neutro
    vd: 20,
    size: 'Médio',
    stats: { pv: 15, defense: 16, agi: 1, for: 1, int: 2, pre: 2, vig: 1 },
    attacks: [
      { name: 'Faca', test: '1d20', damage: '1d4+1 corte' },
      { name: 'Ritual (Dano)', test: 'DT 15', damage: '2d8+2 (Elemento)' }
    ],
    description: 'Membro de seita novato. Pode conjurar rituais fracos.'
  },
  {
    id: 'assassino',
    name: 'Assassino Profissional',
    element: 'medo',
    vd: 80,
    size: 'Médio',
    stats: { pv: 90, defense: 26, agi: 4, for: 2, int: 3, pre: 3, vig: 2 },
    attacks: [
        { name: 'Faca (Furtivo)', test: '4d20+17', damage: '1d4+11 corte (+4d6 furtivo)' },
        { name: 'Pistola', test: '4d20+15', damage: '1d12+14 balístico' }
    ],
    description: 'Matador de aluguel furtivo e letal.'
  }
];