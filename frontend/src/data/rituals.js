export const RITUALS = [
  // =================================================================================
  // 1º CÍRCULO (Pág. 122)
  // =================================================================================
  
  // --- CONHECIMENTO ---
  {
    id: 'compreensao_paranormal',
    name: 'Compreensão Paranormal',
    element: 'Conhecimento',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser ou objeto',
    duration: 'cena',
    resistance: 'Vontade anula',
    description: 'Você entende qualquer linguagem escrita ou falada. Se tocar um objeto, entende as informações nele. Se tocar um ser, pode se comunicar com ele.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alcance curto, alvos escolhidos. Entende todos os alvos.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Alcance pessoal (você). Pode falar, entender e escrever qualquer idioma.' }
    ]
  },
  {
    id: 'enfeiticar',
    name: 'Enfeitiçar',
    element: 'Conhecimento',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 pessoa',
    duration: 'cena',
    resistance: 'Vontade anula',
    description: 'Torna o alvo prestativo (+10 em Diplomacia com ele). Se você ou aliados atacarem o alvo, o efeito acaba.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Você sugere uma ação e o alvo obedece (se não for suicida).' },
      { name: 'Verdadeiro (+5 PE)', description: 'Afeta todos os alvos no alcance.' }
    ]
  },
  {
    id: 'ouvir_sussurros',
    name: 'Ouvir os Sussurros',
    element: 'Conhecimento',
    circle: 1,
    execution: 'completa',
    range: 'pessoal',
    target: 'você',
    duration: 'instantânea',
    resistance: null,
    description: 'Faz uma pergunta de "sim" ou "não" sobre uma ação imediata. O mestre rola 1d6: 2-6 acerta, 1 falha.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Execução 1 min. Pergunta sobre evento de até 1 dia no futuro. Recebe pistas.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Execução 10 min. 5 rodadas de perguntas (uma por rodada).' }
    ]
  },
  {
    id: 'perturbacao',
    name: 'Perturbação',
    element: 'Conhecimento',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 pessoa',
    duration: '1 rodada',
    resistance: 'Vontade anula',
    description: 'Dá uma ordem simples ao alvo (Fuja, Largue, Pare, Sente-se ou Venha). Ele deve obedecer no turno dele.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda alvo para "1 ser". Adiciona comando "Sofra" (3d8 dano Conhecimento e abalado).' },
      { name: 'Verdadeiro (+5 PE)', description: 'Até 5 seres. Adiciona comando "Ataque".' }
    ]
  },
  {
    id: 'tecer_ilusao',
    name: 'Tecer Ilusão',
    element: 'Conhecimento',
    circle: 1,
    execution: 'padrão',
    range: 'médio',
    target: 'efeito (4 cubos de 1,5m)',
    duration: 'cena',
    resistance: 'Vontade desacredita',
    description: 'Cria uma ilusão visual ou sonora simples. Não cria cheiros, texturas ou temperatura.',
    advanced: [
      { name: 'Discente (+2 PE)', description: '8 cubos. Ilusão completa (som, cheiro, temperatura). Seres não atravessam sem teste.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Ilusão de perigo real. Alvo sofre 6d6 mental se falhar na vontade.' }
    ]
  },
  {
    id: 'terceiro_olho',
    name: 'Terceiro Olho',
    element: 'Conhecimento',
    circle: 1,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: 'Você enxerga auras paranormais e invisibilidade. Pode gastar ação de movimento para ver se um ser tem rituais.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Duração muda para 1 dia.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Enxerga através de objetos e seres invisíveis (silhuetas).' }
    ]
  },

  // --- ENERGIA ---
  {
    id: 'amaldicoar_tecnologia',
    name: 'Amaldiçoar Tecnologia',
    element: 'Energia',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 acessório ou arma de fogo',
    duration: 'cena',
    resistance: null,
    description: 'O item recebe uma modificação a sua escolha (ex: Mira Laser, Calibre Grosso).',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Recebe duas modificações.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Recebe três modificações.' }
    ]
  },
  {
    id: 'coincidencia_forcada',
    name: 'Coincidência Forçada',
    element: 'Energia',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'cena',
    resistance: null,
    description: 'O alvo recebe +2 em testes de perícia.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alvo: aliados escolhidos.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Bônus aumenta para +5.' }
    ]
  },
  {
    id: 'eletrocussao',
    name: 'Eletrocussão',
    element: 'Energia',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'instantânea',
    resistance: 'Fortitude parcial',
    description: 'Dispara um raio. 3d6 dano de eletricidade e alvo fica vulnerável (1 rodada). Fortitude reduz metade e evita vulnerável.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Vira linha de 30m. 6d6 dano em todos na área.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Vários raios em alvos escolhidos. 8d6 dano em cada.' }
    ]
  },
  {
    id: 'embaralhar',
    name: 'Embaralhar',
    element: 'Energia',
    circle: 1,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: 'Cria 3 cópias ilusórias. Recebe +6 na Defesa. Cada erro contra você destrói uma cópia e reduz bônus em 2.',
    advanced: [
      { name: 'Discente (+2 PE)', description: '5 cópias (+10 Defesa).' },
      { name: 'Verdadeiro (+5 PE)', description: '8 cópias (+16 Defesa). Cópia destruída ofusca o atacante.' }
    ]
  },
  {
    id: 'luz',
    name: 'Luz',
    element: 'Energia',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 objeto',
    duration: 'cena',
    resistance: 'Vontade anula',
    description: 'Objeto emite luz brilhante em 9m de raio.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Cria 4 esferas de luz móveis. Podem ofuscar inimigos.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Luz do sol. Aliados +1d6 Vontade, inimigos ofuscados.' }
    ]
  },
  {
    id: 'polarizacao_caotica',
    name: 'Polarização Caótica',
    element: 'Energia',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: 'você',
    duration: 'sustentada',
    resistance: 'Vontade anula',
    description: 'Atrai ou repele metal. ATRAIR: Puxa objetos pequenos. REPELIR: RD 5 contra projéteis/lâminas.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Instantânea. Arremessa objetos (dano 1d6 a 10d6).' },
      { name: 'Verdadeiro (+5 PE)', description: 'Levita e move seres/objetos grandes de metal ou segurando metal.' }
    ]
  },

  // --- MORTE ---
  {
    id: 'cicatrizacao',
    name: 'Cicatrização',
    element: 'Morte',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'instantânea',
    resistance: null,
    description: 'Acelera o tempo para fechar feridas. Cura 3d8+3 PV. O alvo envelhece 1 ano.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Cura 5d8+5 PV.' },
      { name: 'Verdadeiro (+9 PE)', description: 'Alcance curto, vários seres. Cura 7d8+7 PV.' }
    ]
  },
  {
    id: 'consumir_manancial',
    name: 'Consumir Manancial',
    element: 'Morte',
    circle: 1,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'instantânea',
    resistance: null,
    description: 'Suga vida ao redor (plantas/insetos). Ganha 3d6 PV temporários.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Ganha 6d6 PV temporários.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Dano em área (3d6 Morte) e ganha PV igual ao dano causado.' }
    ]
  },
  {
    id: 'decadencia',
    name: 'Decadência',
    element: 'Morte',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'instantânea',
    resistance: 'Fortitude reduz metade',
    description: 'Causa 2d8+2 de dano de Morte.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Causa 3d8+3. Dispara como ataque corpo a corpo (soma dano da arma).' },
      { name: 'Verdadeiro (+5 PE)', description: 'Explosão em área (6m). Causa 8d8+8 dano em todos.' }
    ]
  },
  {
    id: 'definhar',
    name: 'Definhar',
    element: 'Morte',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'cena',
    resistance: 'Fortitude parcial',
    description: 'Alvo fica fatigado. Se passar na resistência, fica vulnerável.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alvo fica exausto. Se passar, fatigado.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Afeta até 5 seres.' }
    ]
  },
  {
    id: 'espirais_perdicao',
    name: 'Espirais da Perdição',
    element: 'Morte',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'cena',
    resistance: 'Vontade parcial',
    description: 'Alvo sofre -1d20 em testes de ataque.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Penalidade aumenta para -2d20.' },
      { name: 'Verdadeiro (+8 PE)', description: 'Penalidade -3d20 e afeta seres escolhidos.' }
    ]
  },
  {
    id: 'nuvem_cinzas',
    name: 'Nuvem de Cinzas',
    element: 'Morte',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: 'nuvem 6m raio',
    duration: 'cena',
    resistance: null,
    description: 'Nuvem escura. Camuflagem leve (perto) e total (longe).',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Você e aliados enxergam através da nuvem.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Nuvem sólida. Reduz deslocamento para 3m e -2 ataque.' }
    ]
  },

  // --- SANGUE ---
  {
    id: 'amaldicoar_arma',
    name: 'Amaldiçoar Arma',
    element: 'Sangue', // Mas pode ser de qualquer elemento
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 arma',
    duration: 'cena',
    resistance: null,
    description: 'Escolha um elemento (Conhecimento, Energia, Morte ou Sangue). Arma causa +1d6 dano desse tipo.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Dano aumenta para +2d6.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Dano +4d6.' }
    ]
  },
  {
    id: 'arma_atroz',
    name: 'Arma Atroz',
    element: 'Sangue',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 arma corpo a corpo',
    duration: 'sustentada',
    resistance: null,
    description: 'Arma recebe +2 em testes de ataque e +1 na margem de ameaça.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Bônus de ataque sobe para +5.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Ataque +5, Ameaça +2 e Multiplicador +1x.' }
    ]
  },
  {
    id: 'armadura_sangue',
    name: 'Armadura de Sangue',
    element: 'Sangue',
    circle: 1,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: 'Carapaça de sangue fornece +5 na Defesa (cumulativo com rituais, não com itens).',
    advanced: [
      { name: 'Discente (+5 PE)', description: '+10 Defesa e RD 5 (físico).' },
      { name: 'Verdadeiro (+9 PE)', description: '+15 Defesa e RD 10 (físico).' }
    ]
  },
  {
    id: 'corpo_adaptado',
    name: 'Corpo Adaptado',
    element: 'Sangue',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'cena',
    resistance: null,
    description: 'Imune a temperaturas extremas, respira na água e não sufoca.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Duração muda para 1 dia.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Alcance curto, afeta vários seres.' }
    ]
  },
  {
    id: 'distorcer_aparencia',
    name: 'Distorcer Aparência',
    element: 'Sangue',
    circle: 1,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: 'Vontade desacredita',
    description: 'Muda sua aparência física. +10 em Enganação para disfarce.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Pode mudar aparência de outro ser (toque).' },
      { name: 'Verdadeiro (+5 PE)', description: 'Afeta vários seres em alcance curto.' }
    ]
  },
  {
    id: 'fortalecimento_sensorial',
    name: 'Fortalecimento Sensorial',
    element: 'Sangue',
    circle: 1,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: 'Recebe +1d20 em Investigação, Luta, Percepção e Pontaria.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Inimigos sofrem -1d20 para te atacar.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Imune a surpreendido/desprevenido. +10 Defesa/Reflexos.' }
    ]
  },
  {
    id: 'odio_incontrolavel',
    name: 'Ódio Incontrolável',
    element: 'Sangue',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 pessoa',
    duration: 'cena',
    resistance: 'Vontade anula',
    description: 'Alvo entra em fúria: +2 ataque, +2 dano corpo a corpo, RD 5. Não pode usar intelecto/rituais. Deve atacar sempre.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Ganha um ataque corpo a corpo extra por rodada.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Bônus sobem para +5 e RD corta metade do dano físico.' }
    ]
  },

  // --- MEDO ---
  {
    id: 'cineraria',
    name: 'Cinerária',
    element: 'Medo',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: 'nuvem 6m raio',
    duration: 'cena',
    resistance: null,
    description: 'Névoa de medo. Aumenta a DT de todos os rituais na área em +5.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Rituais na área custam -2 PE.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Rituais na área causam dano máximo.' }
    ]
  },

  // =================================================================================
  // 2º CÍRCULO (Pág. 125)
  // =================================================================================
  
  {
    id: 'aprimorar_mente',
    name: 'Aprimorar Mente',
    element: 'Conhecimento',
    circle: 2,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'cena',
    resistance: null,
    description: 'Alvo recebe +1 em Intelecto ou Presença.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Bônus aumenta para +2.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Bônus aumenta para +3.' }
    ]
  },
  {
    id: 'deteccao_ameacas',
    name: 'Detecção de Ameaças',
    element: 'Conhecimento',
    circle: 2,
    execution: 'padrão',
    range: 'pessoal',
    target: 'esfera 18m',
    duration: 'cena',
    resistance: null,
    description: 'Sente presença de seres hostis/armadilhas. Gasta movimento para saber direção/distância (Percepção DT 20).',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Não fica desprevenido contra ameaças. +5 contra armadilhas.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Duração 1 dia.' }
    ]
  },
  {
    id: 'esconder_olhos',
    name: 'Esconder dos Olhos',
    element: 'Conhecimento',
    circle: 2,
    execution: 'livre',
    range: 'pessoal',
    target: 'você',
    duration: '1 rodada',
    resistance: null,
    description: 'Invisibilidade (Camuflagem total, +15 Furtividade). Acaba se atacar.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Sustentada. Esfera de invisibilidade de 3m para aliados.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Ação padrão. Alvo "1 ser". Duração sustentada. Não dissipa ao atacar.' }
    ]
  },
  {
    id: 'invadir_mente',
    name: 'Invadir Mente',
    element: 'Conhecimento',
    circle: 2,
    execution: 'padrão',
    range: 'médio',
    target: '1 ser',
    duration: 'inst./1 dia',
    resistance: 'Vontade parcial',
    description: 'Escolha: 6d6 dano mental + atordoado (1 rodada) OU Ligação Telepática com voluntários.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Dano 10d6. Telepatia permite ver pelos olhos do alvo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Dano 10d6 em área. Telepatia com até 5 pessoas.' }
    ]
  },
  {
    id: 'localizacao',
    name: 'Localização',
    element: 'Conhecimento',
    circle: 2,
    execution: 'padrão',
    range: 'pessoal',
    target: 'círculo 90m',
    duration: 'cena',
    resistance: null,
    description: 'Sabe direção de objeto/ser. Bloqueado por chumbo.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Descobre caminho para sair/entrar em labirinto (1 hora).' },
      { name: 'Verdadeiro (+7 PE)', description: 'Raio de 1km.' }
    ]
  },
  {
    id: 'chamas_caos',
    name: 'Chamas do Caos',
    element: 'Energia',
    circle: 2,
    execution: 'padrão',
    range: 'curto',
    target: 'variado',
    duration: 'cena',
    resistance: null,
    description: 'Efeitos de fogo: +1d6 dano na arma, esquentar metal (1d6/rodada), apagar fogo ou mover chamas.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Sustentada. Projeta labareda (4d6 energia).' },
      { name: 'Verdadeiro (+7 PE)', description: 'Dano da labareda 8d6.' }
    ]
  },
  {
    id: 'contencao_fantasmagorica',
    name: 'Contenção Fantasmagórica',
    element: 'Energia',
    circle: 2,
    execution: 'padrão',
    range: 'médio',
    target: '1 ser',
    duration: 'cena',
    resistance: 'Reflexos anula',
    description: '3 laços prendem o alvo (Agarrado). Pode quebrar laços (Atletismo ou Dano).',
    advanced: [
      { name: 'Discente (+3 PE)', description: '6 laços. Pode prender múltiplos alvos.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Laços explodem ao quebrar (2d6+2 dano).' }
    ]
  },
  {
    id: 'dissonancia_acustica',
    name: 'Dissonância Acústica',
    element: 'Energia',
    circle: 2,
    execution: 'padrão',
    range: 'médio',
    target: 'esfera 6m',
    duration: 'sustentada',
    resistance: 'Fortitude anula',
    description: 'Todos na área ficam Surdos e não podem conjurar rituais.',
    advanced: [
      { name: 'Discente (+1 PE)', description: 'Alvo objeto. Emana silêncio de 3m.' },
      { name: 'Verdadeiro (+3 PE)', description: 'Duração Cena. Som não sai da área, mas dentro funciona normal.' }
    ]
  },
  {
    id: 'sopro_caos',
    name: 'Sopro do Caos',
    element: 'Energia',
    circle: 2,
    execution: 'padrão',
    range: 'médio',
    target: 'variado',
    duration: 'sustentada',
    resistance: 'Fortitude anula',
    description: 'Controla vento. Levita ser (Médio), Empurra (cone 4.5m) ou cria Vento Forte.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Afeta alvos Grandes.' },
      { name: 'Verdadeiro (+9 PE)', description: 'Afeta alvos Enormes.' }
    ]
  },
  {
    id: 'tela_ruido',
    name: 'Tela de Ruído',
    element: 'Energia',
    circle: 2,
    execution: 'padrão (ou reação)',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: 'Ganha 30 PV temporários contra dano físico. OU (Reação) RD 15 contra um ataque.',
    advanced: [
      { name: 'Discente (+3 PE)', description: '60 PV ou RD 30.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Cria cúpula impenetrável em volta de 1 ser.' }
    ]
  },
  {
    id: 'desacelerar_impacto',
    name: 'Desacelerar Impacto',
    element: 'Morte',
    circle: 2,
    execution: 'reação',
    range: 'curto',
    target: '1 ser ou objeto',
    duration: 'instantânea',
    resistance: null,
    description: 'Queda lenta (sem dano) OU reduz dano de projétil pela metade.',
    advanced: [
      { name: 'Verdadeiro (+3 PE)', description: 'Afeta até 100 espaços de objetos/seres.' }
    ]
  },
  {
    id: 'eco_espiral',
    name: 'Eco Espiral',
    element: 'Morte',
    circle: 2,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: '2 rodadas',
    resistance: 'Fortitude metade',
    description: 'Prende entropia. No 2º turno, descarrega causando dano igual ao que o alvo sofreu na rodada anterior.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Até 5 seres.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Dura 3 rodadas (acumula mais dano).' }
    ]
  },
  {
    id: 'miasma_entropico',
    name: 'Miasma Entrópico',
    element: 'Morte',
    circle: 2,
    execution: 'padrão',
    range: 'médio',
    target: 'nuvem 6m raio',
    duration: 'instantânea',
    resistance: 'Fortitude parcial',
    description: '4d8 dano químico + enjoado (1 rodada). Fortitude reduz metade e evita enjoo.',
    advanced: [
      { name: 'Discente (+3 PE)', description: '6d8 dano de Morte.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Dura 3 rodadas (dano por turno).' }
    ]
  },
  {
    id: 'paradoxo',
    name: 'Paradoxo',
    element: 'Morte',
    circle: 2,
    execution: 'padrão',
    range: 'médio',
    target: 'esfera 6m',
    duration: 'instantânea',
    resistance: 'Fortitude metade',
    description: 'Causa 6d6 dano de Morte em área.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Esfera pequena (1.5m) que pode mover e causa 4d6/rodada.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Dano aumenta para 13d6.' }
    ]
  },
  {
    id: 'velocidade_mortal',
    name: 'Velocidade Mortal',
    element: 'Morte',
    circle: 2,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'sustentada',
    resistance: null,
    description: 'Alvo ganha 1 ação de movimento extra por turno.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Ganha 1 ação padrão extra por turno.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Afeta alvos escolhidos.' }
    ]
  },
  {
    id: 'aprimorar_fisico',
    name: 'Aprimorar Físico',
    element: 'Sangue',
    circle: 2,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'cena',
    resistance: null,
    description: 'Alvo recebe +1 em Força ou Agilidade.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Bônus aumenta para +2.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Bônus aumenta para +3.' }
    ]
  },
  {
    id: 'descarnar',
    name: 'Descarnar',
    element: 'Sangue',
    circle: 2,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'instantânea',
    resistance: 'Fortitude parcial',
    description: '6d8 dano (corte/sangue) + Sangrando (2d8/rodada). Fortitude reduz metade e evita sangramento.',
    advanced: [
      { name: 'Discente (+3 PE)', description: '10d8 dano inicial, 4d8 sangramento.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Sustentada. Seus ataques causam +4d8 e sangramento.' }
    ]
  },
  {
    id: 'flagelo_sangue',
    name: 'Flagelo de Sangue',
    element: 'Sangue',
    circle: 2,
    execution: 'padrão',
    range: 'toque',
    target: '1 pessoa',
    duration: 'cena',
    resistance: 'Fortitude parcial',
    description: 'Dá uma ordem. Se desobedecer, sofre 10d6 dano de sangue + enjoado.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Afeta qualquer ser (exceto sangue).' },
      { name: 'Verdadeiro (+7 PE)', description: 'Duração 1 dia.' }
    ]
  },
  {
    id: 'hemofagia',
    name: 'Hemofagia',
    element: 'Sangue',
    circle: 2,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'instantânea',
    resistance: 'Fortitude metade',
    description: '6d6 dano de sangue. Você cura metade do dano causado.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Faz um ataque corpo a corpo junto. Soma dano da arma.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Aura de 4d6 dano/rodada que cura você.' }
    ]
  },
  {
    id: 'transfusao_vital',
    name: 'Transfusão Vital',
    element: 'Sangue',
    circle: 2,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'instantânea',
    resistance: null,
    description: 'Você perde até 30 PV e o alvo cura a mesma quantidade.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Transfere até 50 PV.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Transfere até 100 PV.' }
    ]
  },
  {
    id: 'protecao_contra_rituais',
    name: 'Proteção contra Rituais',
    element: 'Medo',
    circle: 2,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'cena',
    resistance: null,
    description: 'RD 5 Paranormal e +5 em resistência contra rituais.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Afeta 5 seres.' },
      { name: 'Verdadeiro (+6 PE)', description: 'RD 10 e +10 resistência.' }
    ]
  },
  {
    id: 'rejeitar_nevoa',
    name: 'Rejeitar Névoa',
    element: 'Medo',
    circle: 2,
    execution: 'padrão',
    range: 'curto',
    target: 'nuvem 6m raio',
    duration: 'cena',
    resistance: null,
    description: 'Dificulta rituais na área (+2 PE, execução maior). Anula Cinerária.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Resistência contra rituais na área -5.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Dano de rituais na área é sempre mínimo.' }
    ]
  },

  // =================================================================================
  // 3º CÍRCULO (Pág. 132)
  // =================================================================================
  {
    id: 'alterar_memoria',
    name: 'Alterar Memória',
    element: 'Conhecimento',
    circle: 3,
    execution: 'padrão',
    range: 'toque',
    target: '1 pessoa',
    duration: 'instantânea',
    resistance: 'Vontade anula',
    description: 'Apaga ou muda memórias de até 1 hora atrás. Recupera em 1d4 dias.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Até 24 horas atrás.' }
    ]
  },
  {
    id: 'contato_paranormal',
    name: 'Contato Paranormal',
    element: 'Conhecimento',
    circle: 3,
    execution: 'completa',
    range: 'pessoal',
    target: 'você',
    duration: '1 dia',
    resistance: null,
    description: 'Ganha 6d6. Pode gastar para somar em testes, mas perde SAN igual ao resultado se der 6.',
    advanced: [
      { name: 'Discente (+4 PE)', description: 'Dados d8 (perde SAN no 8).' },
      { name: 'Verdadeiro (+9 PE)', description: 'Dados d12 (perde SAN no 12).' }
    ]
  },
  {
    id: 'mergulho_mental',
    name: 'Mergulho Mental',
    element: 'Conhecimento',
    circle: 3,
    execution: 'padrão',
    range: 'toque',
    target: '1 pessoa',
    duration: 'sustentada',
    resistance: 'Vontade parcial',
    description: 'Lê pensamentos superficiais. Se falhar na vontade, responde pergunta com sim/não.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Alcance ilimitado com item pessoal do alvo.' }
    ]
  },
  {
    id: 'videncia',
    name: 'Vidência',
    element: 'Conhecimento',
    circle: 3,
    execution: 'completa',
    range: 'ilimitado',
    target: '1 ser',
    duration: '5 rodadas',
    resistance: 'Vontade anula',
    description: 'Vê e ouve o alvo à distância através de superfície reflexiva.',
    advanced: []
  },
  {
    id: 'convocacao_instantanea',
    name: 'Convocação Instantânea',
    element: 'Energia',
    circle: 3,
    execution: 'padrão',
    range: 'ilimitado',
    target: '1 objeto marcado',
    duration: 'instantânea',
    resistance: 'Vontade anula',
    description: 'Teleporta objeto preparado (2 espaços) para sua mão.',
    advanced: [
      { name: 'Discente (+4 PE)', description: 'Objeto de até 10 espaços.' },
      { name: 'Verdadeiro (+9 PE)', description: 'Recipiente com 10 espaços (baú, mala). Permanente.' }
    ]
  },
  {
    id: 'salto_fantasma',
    name: 'Salto Fantasma',
    element: 'Energia',
    circle: 3,
    execution: 'padrão',
    range: 'médio',
    target: 'você',
    duration: 'instantânea',
    resistance: null,
    description: 'Teleporte para lugar visível ou conhecido. Encerra turno.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Reação. Teleporte 1,5m, +10 Defesa/Reflexos.' },
      { name: 'Verdadeiro (+4 PE)', description: 'Leva até 2 seres voluntários.' }
    ]
  },
  {
    id: 'transfigurar_agua',
    name: 'Transfigurar Água',
    element: 'Energia',
    circle: 3,
    execution: 'padrão',
    range: 'longo',
    target: 'esfera 30m',
    duration: 'cena',
    resistance: 'Varia',
    description: 'Congelar, Derreter, Enchente (+4.5m), Evaporar (5d8 dano) ou Partir água.',
    advanced: [
      { name: 'Verdadeiro (+5 PE)', description: 'Enchente +12m, Evaporar 10d8 dano.' }
    ]
  },
  {
    id: 'transfigurar_terra',
    name: 'Transfigurar Terra',
    element: 'Energia',
    circle: 3,
    execution: 'padrão',
    range: 'longo',
    target: '9 cubos de 1.5m',
    duration: 'instantânea',
    resistance: 'Varia',
    description: 'Amolecer (Lama/Desabamento 10d6), Modelar (Objetos/Paredes), Solidificar (Prende).',
    advanced: [
      { name: 'Discente (+3 PE)', description: '15 cubos.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Afeta metal e minerais.' }
    ]
  },
  {
    id: 'ancora_temporal',
    name: 'Âncora Temporal',
    element: 'Morte',
    circle: 3,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'cena',
    resistance: 'Vontade parcial',
    description: 'Alvo não pode se deslocar (mas pode agir). Se passar 2x na resistência, acaba.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Afeta seres escolhidos.' }
    ]
  },
  {
    id: 'poeira_podridao',
    name: 'Poeira da Podridão',
    element: 'Morte',
    circle: 3,
    execution: 'padrão',
    range: 'médio',
    target: 'nuvem 6m raio',
    duration: 'sustentada',
    resistance: 'Fortitude metade',
    description: '4d8 dano de Morte/rodada. Impede cura na área.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Dano 4d8+16.' }
    ]
  },
  {
    id: 'tentaculos_lodo',
    name: 'Tentáculos de Lodo',
    element: 'Morte',
    circle: 3,
    execution: 'padrão',
    range: 'médio',
    target: 'círculo 6m',
    duration: 'cena',
    resistance: 'Agarrar',
    description: 'Tentáculos agarram quem entrar na área. Dano 4d6/rodada se agarrado.',
    advanced: [
      { name: 'Verdadeiro (+5 PE)', description: 'Raio 9m, Dano 6d6.' }
    ]
  },
  {
    id: 'zerar_entropia',
    name: 'Zerar Entropia',
    element: 'Morte',
    circle: 3,
    execution: 'padrão',
    range: 'curto',
    target: '1 pessoa',
    duration: 'cena',
    resistance: 'Vontade parcial',
    description: 'Paralisa o alvo. Se passar, fica lento.',
    advanced: [
      { name: 'Discente (+4 PE)', description: 'Alvo 1 ser.' },
      { name: 'Verdadeiro (+11 PE)', description: 'Seres escolhidos.' }
    ]
  },
  {
    id: 'ferver_sangue',
    name: 'Ferver Sangue',
    element: 'Sangue',
    circle: 3,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'sustentada',
    resistance: 'Fortitude parcial',
    description: '4d8 dano de sangue/rodada e fica Fraco. Se passar, metade dano e não fica fraco.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Seres escolhidos.' }
    ]
  },
  {
    id: 'forma_monstruosa',
    name: 'Forma Monstruosa',
    element: 'Sangue',
    circle: 3,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: 'Vira monstro Grande. +5 ataque/dano, +30 PV. Não fala/conjura. Ataca ser mais próximo.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Imune a atordoado, fadiga, veneno, etc.' },
      { name: 'Verdadeiro (+9 PE)', description: '+10 ataque/dano, +50 PV.' }
    ]
  },
  {
    id: 'purgatorio',
    name: 'Purgatório',
    element: 'Sangue',
    circle: 3,
    execution: 'padrão',
    range: 'curto',
    target: 'área 6m raio',
    duration: 'sustentada',
    resistance: 'Fortitude parcial',
    description: 'Inimigos na área vulneráveis a dano físico. Sair causa 6d6 dano e pode prender.',
    advanced: []
  },
  {
    id: 'vomitar_pestes',
    name: 'Vomitar Pestes',
    element: 'Sangue',
    circle: 3,
    execution: 'padrão',
    range: 'médio',
    target: 'enxame Grande',
    duration: 'sustentada',
    resistance: 'Reflexos metade',
    description: 'Cria enxame. 5d12 dano de sangue por rodada quem estiver no espaço.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Enxame agarra alvos.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Enxame Enorme, voo 18m.' }
    ]
  },
  {
    id: 'dissipar_ritual',
    name: 'Dissipar Ritual',
    element: 'Medo',
    circle: 3,
    execution: 'padrão',
    range: 'médio',
    target: '1 ser ou objeto',
    duration: 'instantânea',
    resistance: 'Ocultismo vs DT',
    description: 'Encerra rituais ativos (teste de Ocultismo). Remove maldição de item por 1 dia.',
    advanced: []
  },

  // =================================================================================
  // 4º CÍRCULO (Pág. 138)
  // =================================================================================
  {
    id: 'controle_mental',
    name: 'Controle Mental',
    element: 'Conhecimento',
    circle: 4,
    execution: 'padrão',
    range: 'médio',
    target: '1 pessoa/animal',
    duration: 'sustentada',
    resistance: 'Vontade parcial',
    description: 'Domina a mente. Alvo obedece comandos (exceto suicidas).',
    advanced: [
      { name: 'Discente (+5 PE)', description: 'Até 5 alvos.' },
      { name: 'Verdadeiro (+10 PE)', description: 'Até 10 alvos.' }
    ]
  },
  {
    id: 'inexistir',
    name: 'Inexistir',
    element: 'Conhecimento',
    circle: 4,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'instantânea',
    resistance: 'Vontade parcial',
    description: 'Apaga da existência. 10d12+10 dano. Se cair a 0 PV, some. Resistência: 2d12 dano e debilitado.',
    advanced: [
      { name: 'Discente (+5 PE)', description: '15d12+15 dano.' },
      { name: 'Verdadeiro (+10 PE)', description: '20d12+20 dano.' }
    ]
  },
  {
    id: 'possessao',
    name: 'Possessão',
    element: 'Conhecimento',
    circle: 4,
    execution: 'padrão',
    range: 'longo',
    target: '1 pessoa',
    duration: '1 dia',
    resistance: 'Vontade anula',
    description: 'Transfere sua consciência para o corpo do alvo.',
    advanced: []
  },
  {
    id: 'alterar_destino',
    name: 'Alterar Destino',
    element: 'Energia',
    circle: 4,
    execution: 'reação',
    range: 'pessoal',
    target: 'você',
    duration: 'instantânea',
    resistance: null,
    description: 'Recebe +15 em um teste de resistência ou Defesa.',
    advanced: [
      { name: 'Verdadeiro (+5 PE)', description: 'Alcance curto, alvo aliado.' }
    ]
  },
  {
    id: 'deflagracao_energia',
    name: 'Deflagração de Energia',
    element: 'Energia',
    circle: 4,
    execution: 'completa',
    range: 'pessoal',
    target: 'explosão 15m',
    duration: 'instantânea',
    resistance: 'Fortitude parcial',
    description: '30d10 dano de Energia em área. Quebra itens tecnológicos.',
    advanced: [
      { name: 'Verdadeiro (+5 PE)', description: 'Escolhe alvos imunes.' }
    ]
  },
  {
    id: 'teletransporte',
    name: 'Teletransporte',
    element: 'Energia',
    circle: 4,
    execution: 'padrão',
    range: 'toque',
    target: '5 seres',
    duration: 'instantânea',
    resistance: null,
    description: 'Viaja até 1000km. Teste Ocultismo define precisão.',
    advanced: [
      { name: 'Verdadeiro (+5 PE)', description: 'Qualquer lugar da Terra.' }
    ]
  },
  {
    id: 'convocar_algoz',
    name: 'Convocar o Algoz',
    element: 'Morte',
    circle: 4,
    execution: 'padrão',
    range: '1,5m',
    target: '1 pessoa',
    duration: 'sustentada',
    resistance: 'Vontade/Fortitude',
    description: 'Cria monstro que persegue o alvo. Causa medo (Vontade) e dano 6d6 ou colapso (Fortitude).',
    advanced: []
  },
  {
    id: 'distorcao_temporal',
    name: 'Distorção Temporal',
    element: 'Morte',
    circle: 4,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: '3 rodadas',
    resistance: null,
    description: 'Para o tempo (bolsão temporal). Você age mas não afeta outros.',
    advanced: []
  },
  {
    id: 'fim_inevitavel',
    name: 'Fim Inevitável',
    element: 'Morte',
    circle: 4,
    execution: 'completa',
    range: 'extremo',
    target: 'vácuo',
    duration: '4 rodadas',
    resistance: 'Fortitude parcial',
    description: 'Cria buraco negro que puxa seres. Quem tocar sofre 100 dano de Morte.',
    advanced: [
      { name: 'Discente (+5 PE)', description: '5 rodadas. Você não é puxado.' },
      { name: 'Verdadeiro (+10 PE)', description: '6 rodadas. Escolhe imunes.' }
    ]
  },
  {
    id: 'capturar_coracao',
    name: 'Capturar o Coração',
    element: 'Sangue',
    circle: 4,
    execution: 'padrão',
    range: 'curto',
    target: '1 pessoa',
    duration: 'cena',
    resistance: 'Vontade parcial',
    description: 'Alvo se apaixona/obceca por você e obedece (exceto suicídio). Teste a cada turno para resistir.',
    advanced: []
  },
  {
    id: 'involucro_carne',
    name: 'Invólucro de Carne',
    element: 'Sangue',
    circle: 4,
    execution: 'padrão',
    range: 'curto',
    target: '1 clone',
    duration: 'cena',
    resistance: null,
    description: 'Cria clone seu (mesma ficha). Você comanda ou assume controle direto.',
    advanced: []
  },
  {
    id: 'vinculo_sangue',
    name: 'Vínculo de Sangue',
    element: 'Sangue',
    circle: 4,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser',
    duration: 'cena',
    resistance: 'Fortitude anula',
    description: 'Quando você sofre dano, alvo sofre metade. Pode inverter efeito.',
    advanced: []
  },
  {
    id: 'canalizar_medo',
    name: 'Canalizar o Medo',
    element: 'Medo',
    circle: 4,
    execution: 'padrão',
    range: 'toque',
    target: '1 pessoa',
    duration: 'permanente',
    resistance: null,
    description: 'Transfere um ritual seu para outra pessoa usar 1 vez. Custa seus PE máximos temporariamente.',
    advanced: []
  },
  {
    id: 'conhecendo_medo',
    name: 'Conhecendo o Medo',
    element: 'Medo',
    circle: 4,
    execution: 'padrão',
    range: 'toque',
    target: '1 pessoa',
    duration: 'instantânea',
    resistance: 'Vontade parcial',
    description: 'Se falhar, SAN vai a 0. Se passar, 10d6 mental + apavorado.',
    advanced: []
  },
  {
    id: 'lamina_medo',
    name: 'Lâmina do Medo',
    element: 'Medo',
    circle: 4,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser',
    duration: 'instantânea',
    resistance: 'Fortitude parcial',
    description: 'Golpeia com fenda na realidade. Se falhar, cai a 0 PV e morrendo. Se passar, 10d8 medo + apavorado.',
    advanced: []
  },
  {
    id: 'medo_tangivel',
    name: 'Medo Tangível',
    element: 'Medo',
    circle: 4,
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: 'Imune a dano mundano e condições físicas. Não pode morrer por dano físico.',
    advanced: []
  },
  {
    id: 'presenca_medo',
    name: 'Presença do Medo',
    element: 'Medo',
    circle: 4,
    execution: 'padrão',
    range: 'pessoal',
    target: 'emanação 9m',
    duration: 'sustentada',
    resistance: 'Vontade parcial',
    description: 'Quem entra na área sofre 5d8 mental + 5d8 medo e fica atordoado.',
    advanced: []
  }
];