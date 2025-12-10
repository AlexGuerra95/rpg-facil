export const CONDITIONS = [
  // --- CONDIÇÕES DE SENTIDOS ---
  {
    id: 'cego',
    name: 'Cego',
    description: 'Desprevenido e lento. -2d20 em testes baseados em Agilidade ou Força. Alvos têm camuflagem total.',
    effects: {
      dicePenalty: 2,
      attributes: ['agi', 'for'] // Afeta perícias de Força e Agilidade
    }
  },
  {
    id: 'surdo',
    name: 'Surdo',
    description: '-2d20 em Iniciativa e Percepção. Condição ruim para rituais.',
    effects: {
      dicePenalty: 2,
      skills: ['iniciativa', 'percepcao'] // Afeta perícias específicas
    }
  },
  {
    id: 'ofuscado',
    name: 'Ofuscado',
    description: '-1d20 em testes de ataque e Percepção.',
    effects: {
      dicePenalty: 1,
      skills: ['pontaria', 'luta', 'percepcao'] // Ataques são Luta/Pontaria
    }
  },

  // --- CONDIÇÕES FÍSICAS E MENTAIS ---
  {
    id: 'fraco',
    name: 'Fraco',
    description: '-1d20 em testes de Agilidade, Força e Vigor.',
    effects: {
      dicePenalty: 1,
      attributes: ['agi', 'for', 'vig']
    }
  },
  {
    id: 'debilitado',
    name: 'Debilitado',
    description: '-2d20 em testes de Agilidade, Força e Vigor.',
    effects: {
      dicePenalty: 2,
      attributes: ['agi', 'for', 'vig']
    }
  },
  {
    id: 'abalado',
    name: 'Abalado',
    description: '-1d20 em testes de perícia.',
    effects: {
      dicePenalty: 1,
      attributes: ['all'] // Afeta TUDO
    }
  },
  {
    id: 'apavorado',
    name: 'Apavorado',
    description: '-2d20 em testes de perícia. Deve fugir da fonte.',
    effects: {
      dicePenalty: 2,
      attributes: ['all']
    }
  },
  {
    id: 'esmorecido',
    name: 'Esmorecido',
    description: '-1d20 em testes de Intelecto e Presença.',
    effects: {
      dicePenalty: 1,
      attributes: ['int', 'pre']
    }
  },
  {
    id: 'frustrado',
    name: 'Frustrado',
    description: '-1d20 em testes de Intelecto e Presença.',
    effects: {
      dicePenalty: 1, // Nota: Se acumular com Esmorecido vira Frustrado (mas a regra diz que substitui, o maior prevalece)
      attributes: ['int', 'pre']
    }
  },
  
  // --- OUTRAS CONDIÇÕES (Sem efeito automático de dados, mas visuais) ---
  { id: 'agarrado', name: 'Agarrado', description: 'Imóvel, desprevenido, -1d20 ataque. Só ataca com armas leves.' },
  { id: 'asfixiado', name: 'Asfixiado', description: 'Não respira. Testes de Fortitude para não cair inconsciente.' },
  { id: 'atordoado', name: 'Atordoado', description: 'Desprevenido e não pode agir.' },
  { id: 'caido', name: 'Caído', description: '-2d20 ataque corpo a corpo. -5 Defesa (corpo a corpo), +5 Defesa (distância).' },
  { id: 'confuso', name: 'Confuso', description: 'Comporta-se aleatoriamente.' },
  { id: 'desprevenido', name: 'Desprevenido', description: '-5 na Defesa e -1d20 Reflexos.' },
  { id: 'doente', name: 'Doente', description: 'Sob efeito de doença.' },
  { id: 'em_chamas', name: 'Em Chamas', description: '1d6 dano de fogo por rodada.' },
  { id: 'enjoado', name: 'Enjoado', description: 'Apenas uma ação (padrão ou movimento) por rodada.' },
  { id: 'enlouquecendo', name: 'Enlouquecendo', description: 'Perigo de insanidade permanente.' },
  { id: 'enredado', name: 'Enredado', description: 'Lento, vulnerável, -1d20 ataque.' },
  { id: 'envenenado', name: 'Envenenado', description: 'Efeito varia conforme veneno.' },
  { id: 'exausto', name: 'Exausto', description: 'Debilitado, lento e vulnerável.' },
  { id: 'fascinado', name: 'Fascinado', description: '-2d20 Percepção. Não age.' },
  { id: 'fatigado', name: 'Fatigado', description: 'Fraco e vulnerável.' },
  { id: 'imovel', name: 'Imóvel', description: 'Deslocamento 0.' },
  { id: 'inconsciente', name: 'Inconsciente', description: 'Indefeso, não age.' },
  { id: 'indefeso', name: 'Indefeso', description: 'Desprevenido, -10 Defesa, falha em Reflexos.' },
  { id: 'lento', name: 'Lento', description: 'Deslocamento à metade. Sem corrida/investida.' },
  { id: 'machucado', name: 'Machucado', description: 'Metade ou menos dos PV totais.' },
  { id: 'morrendo', name: 'Morrendo', description: 'Com 0 PV. Três falhas = morte.' },
  { id: 'paralisado', name: 'Paralisado', description: 'Imóvel e indefeso.' },
  { id: 'pasmo', name: 'Pasmo', description: 'Não pode fazer ações.' },
  { id: 'perturbado', name: 'Perturbado', description: 'Metade ou menos da SAN.' },
  { id: 'petrificado', name: 'Petrificado', description: 'Inconsciente, RD 10.' },
  { id: 'sangrando', name: 'Sangrando', description: 'Perde PV por rodada.' },
  { id: 'surpreendido', name: 'Surpreendido', description: 'Desprevenido, não age.' },
  { id: 'vulneravel', name: 'Vulnerável', description: '-2 na Defesa.' },
];