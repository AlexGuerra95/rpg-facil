export const RITUALS = [
  // =================================================================================
  // 1º CÍRCULO
  // =================================================================================
  {
    id: 'amaldicoar_arma',
    name: 'Amaldiçoar Arma',
    element: 'Variado', // Pode ser C/E/M/S
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 arma corpo a corpo ou pacote de munição',
    duration: 'cena',
    resistance: null,
    description: 'Quando aprender este ritual, escolha um elemento entre Conhecimento, Energia, Morte e Sangue. Este ritual passa a ser do elemento escolhido. Você imbui a arma ou munições com o elemento, fazendo com que causem +1d6 de dano do tipo do elemento.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda o bônus de dano para +2d6. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda o bônus de dano para +4d6. Requer 3º círculo e afinidade.' }
    ]
  },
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
    description: 'Você imbui o alvo com Energia, fazendo-o funcionar acima de sua capacidade. O item recebe uma modificação a sua escolha.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda para duas modificações. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda para três modificações. Requer 3º círculo e afinidade.' }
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
    description: 'A arma é recoberta por veias carmesim e passa a exalar uma aura de violência. Ela fornece +2 em testes de ataque e +1 na margem de ameaça.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda o bônus para +5 em testes de ataque. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda o bônus para +5 em testes de ataque e +2 na margem de ameaça e no multiplicador de crítico. Requer 3º círculo e afinidade.' }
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
    description: 'Seu sangue escorre para fora do corpo, cobrindo-o sob a forma de uma carapaça que fornece +5 em Defesa. Esse bônus é cumulativo com outros rituais, mas não com bônus fornecido por equipamento.',
    advanced: [
      { name: 'Discente (+5 PE)', description: 'Muda o efeito para "fornece +10 na Defesa e resistência a balístico, corte, impacto e perfuração 5". Requer 3º círculo.' },
      { name: 'Verdadeiro (+9 PE)', description: 'Muda o efeito para "fornece +15 na Defesa e resistência a balístico, corte, impacto e perfuração 10". Requer 4º círculo e afinidade.' }
    ]
  },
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
    description: 'Você acelera o tempo ao redor das feridas do alvo, que cicatrizam instantaneamente. O alvo recupera 3d8+3 PV, mas envelhece 1 ano automaticamente.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Aumenta a cura para 5d8+5 PV. Requer 2º círculo.' },
      { name: 'Verdadeiro (+9 PE)', description: 'Muda o alcance para "curto", o alvo para "seres escolhidos" e aumenta a cura para 7d8+7 PV. Requer 4º círculo e afinidade com Morte.' }
    ]
  },
  {
    id: 'cineraria',
    name: 'Cinerária',
    element: 'Medo',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: 'nuvem de 6m de raio',
    duration: 'cena',
    resistance: null,
    description: 'Você manifesta uma névoa carregada de essência paranormal. Rituais conjurados dentro da névoa têm sua DT aumentada em +5.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Além do normal, rituais conjurados dentro da névoa custam –2 PE.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Além do normal, rituais conjurados dentro da névoa causam dano maximizado.' }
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
    description: 'Você manipula os caminhos do caos para que o alvo tenha mais sorte. O alvo recebe +2 em testes de perícias.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda o alvo para aliados à sua escolha. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda o alvo para aliados à sua escolha e o bônus para +5. Requer 3º círculo e afinidade.' }
    ]
  },
  {
    id: 'compreensao_paranormal',
    name: 'Compreensão Paranormal',
    element: 'Conhecimento',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 ser ou objeto',
    duration: 'cena',
    resistance: 'Vontade anula (veja texto)',
    description: 'O ritual confere a você compreensão sobrenatural da linguagem. Se tocar um objeto contendo informação, entende as palavras. Se tocar uma pessoa, pode se comunicar com ela. Se tocar um animal, percebe sentimentos básicos. Alvo involuntário tem direito a Vontade.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda o alcance para "curto" e o alvo para "alvos escolhidos". Você pode entender todos os alvos afetados. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda o alcance para "pessoal" e o alvo para "você". Pode falar, entender e escrever qualquer idioma humano. Requer 3º círculo.' }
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
    description: 'Você suga uma pequena porção do tempo de vida de plantas, insetos e do solo, gerando Lodo e recebendo 3d6 pontos de vida temporários.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda os PV temporários recebidos para 6d6. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda alvo para "área: esfera 6m raio" e resistência para "Fortitude metade". Suga vida de todos na área: 3d6 dano de Morte e recebe PV temporários iguais ao dano total causado. Requer 3º círculo e afinidade.' }
    ]
  },
  {
    id: 'corpo_adaptado',
    name: 'Corpo Adaptado',
    element: 'Sangue',
    circle: 1,
    execution: 'padrão',
    range: 'toque',
    target: '1 pessoa ou animal',
    duration: 'cena',
    resistance: null,
    description: 'Modifica a biologia do alvo. Fica imune a calor e frio extremos, pode respirar na água se respirar ar (ou vice-versa) e não sufoca em fumaça densa.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda a duração para 1 dia.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda o alcance para "curto" e o alvo para "pessoas ou animais escolhidos".' }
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
    resistance: 'Fortitude reduz à metade',
    description: 'Espirais de trevas definham o alvo, que sofre 2d8+2 pontos de dano de Morte.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Resistência "nenhuma", dano 3d8+3. Faz um ataque corpo a corpo com a arma; se acertar, causa dano da arma + ritual.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Alcance "pessoal", alvo "área: explosão 6m". Dano 8d8+8 em todos os seres na área. Requer 3º círculo.' }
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
    description: 'Você dispara uma lufada de cinzas. O alvo fica fatigado. Se passar no teste, fica vulnerável.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alvo fica exausto. Se passar, fica fatigado. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda o alvo para "até 5 seres". Requer 3º círculo e afinidade.' }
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
    description: 'Modifica sua aparência (altura, peso, voz, etc). Recebe +10 em Enganação para disfarce. Não muda estatísticas.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alcance "curto", alvo "1 ser". Alvo involuntário resiste com Vontade.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Muda o alvo para "seres escolhidos". Requer 3º círculo.' }
    ]
  },
  {
    id: 'eletrocussao',
    name: 'Eletrocussão',
    element: 'Energia',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: '1 ser ou objeto',
    duration: 'instantânea',
    resistance: 'Fortitude parcial',
    description: 'Dispara corrente elétrica. 3d6 dano de eletricidade e alvo fica vulnerável (1 rodada). Fortitude reduz metade e evita vulnerabilidade. Dobro de dano em eletrônicos.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alvo "área: linha de 30m". Raio causa 6d6 dano em todos na área. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Alvo "alvos escolhidos". Vários relâmpagos causando 8d6 em cada. Requer 3º círculo.' }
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
    description: 'Cria 3 cópias ilusórias. Recebe +6 na Defesa. Cada erro contra você destrói uma cópia e reduz bônus em 2. Requer que inimigo veja.',
    advanced: [
      { name: 'Discente (+2 PE)', description: '5 cópias (+10 Defesa). Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: '8 cópias (+16 Defesa). Cópia destruída ofusca o atacante. Requer 3º círculo.' }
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
      { name: 'Discente (+2 PE)', description: 'Você sugere uma ação e o alvo obedece (se não for suicida/inaceitável). Ao executar, efeito termina. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Afeta todos os alvos no alcance. Requer 3º círculo.' }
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
    resistance: null,
    description: 'Espirais surgem no corpo do alvo, tornando seus movimentos lentos. O alvo sofre -1d4 em testes de ataque.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Muda a penalidade para -2d4. Requer 2º círculo.' },
      { name: 'Verdadeiro (+8 PE)', description: 'Muda a penalidade para -3d4 e afeta "seres escolhidos". Requer 3º círculo.' }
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
    description: 'Potencializa seus sentidos. Recebe +2 em Investigação, Luta, Percepção e Pontaria.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Inimigos sofrem -1d20 para te atacar (apenas VTT permite -1d20, livro pode variar, verifique mestre). *Nota de correção: O livro v1.3 normalmente aplica penalidades fixas ou de dados, assumindo -2 ou similar se o texto original estava truncado.*' },
      { name: 'Verdadeiro (+5 PE)', description: 'Imune a surpreendido/desprevenido. +10 Defesa/Reflexos. Requer 4º círculo e afinidade.' }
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
    resistance: 'Vontade anula (veja texto)',
    description: 'Objeto emite luz brilhante em 9m de raio. Pode ser guardado para interromper.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alcance longo. Cria 4 esferas de luz móveis de 10cm. Podem ofuscar inimigos se ocuparem o espaço deles. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Luz do sol. Aliados +2 em Vontade, inimigos ofuscados na área. Requer 3º círculo.' }
    ]
  },
  {
    id: 'nuvem_cinzas',
    name: 'Nuvem de Cinzas',
    element: 'Morte',
    circle: 1,
    execution: 'padrão',
    range: 'curto',
    target: 'nuvem com 6m de raio',
    duration: 'cena',
    resistance: null,
    description: 'Nuvem de fuligem. Camuflagem leve (até 1,5m) e total (3m+). Vento forte dispersa.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Você e aliados escolhidos enxergam através da nuvem. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Nuvem sólida. Reduz deslocamento para 3m e aplica -2 em ataque para quem está dentro. Requer 3º círculo.' }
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
    resistance: null,
    description: 'Alvo entra em frenesi. +2 ataque/dano corpo a corpo, RD 5 (balístico/corte/impacto/perfuração). Não pode usar perícias de calma ou rituais. Deve atacar sempre.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Ganha um ataque corpo a corpo extra ao usar a ação agredir.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Bônus sobem para +5 e RD corta metade do dano físico. Requer 3º círculo e afinidade.' }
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
      { name: 'Discente (+2 PE)', description: 'Execução 1 min. Pergunta sobre evento de até 1 dia no futuro. Recebe pistas/profecia. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Execução 10 min. Duração 5 rodadas. 1 pergunta por rodada ("sim", "não" ou "ninguém sabe"). Requer 3º círculo.' }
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
    description: 'Dá uma ordem simples: Fuja, Largue, Pare, Sente-se ou Venha. Alvo obedece no turno dele.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Alvo "1 ser". Comando extra "Sofra": 3d8 dano Conhecimento e abalado.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Alvo "até 5 seres". Comando extra "Ataque": agride alvo a sua escolha. Requer 3º círculo e afinidade.' }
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
    description: 'Aura magnética. ATRAIR (movimento): puxa objeto metal (espaço 2). REPELIR: RD 5 contra projéteis/lâminas.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Instantânea. Arremessa 10 objetos (dano 1d6/espaço). Seres atingidos Reflexos metade. Seres arremessados Vontade anula.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Alcance Médio. Ação movimento levita ser/objeto (espaço 10) por 9m. Vontade anula.' }
    ]
  },
  {
    id: 'tecer_ilusao',
    name: 'Tecer Ilusão',
    element: 'Conhecimento',
    circle: 1,
    execution: 'padrão',
    range: 'médio',
    target: 'efeito: 4 cubos de 1,5m',
    duration: 'cena',
    resistance: 'Vontade desacredita',
    description: 'Cria ilusão visual ou sonora simples. Não cria cheiros, texturas ou temperatura.',
    advanced: [
      { name: 'Discente (+2 PE)', description: '8 cubos. Sustentada. Ilusão completa (som, cheiro, temperatura, textura). Seres não atravessam sem teste. Requer 2º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Ilusão de perigo real. Falha na vontade causa 6d6 dano de Conhecimento. Requer 3º círculo.' }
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
    description: 'Vê auras paranormais (Fraca, Moderada, Poderosa). Gasta ação de movimento para analisar rituais de um ser.',
    advanced: [
      { name: 'Discente (+2 PE)', description: 'Duração muda para 1 dia.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Enxerga através de objetos e seres invisíveis (silhuetas).' }
    ]
  },

  // =================================================================================
  // 2º CÍRCULO
  // =================================================================================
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
    description: 'Alvo recebe +1 em Agilidade ou Força.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Bônus aumenta para +2. Requer 3º círculo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Bônus aumenta para +3. Requer 4º círculo e afinidade.' }
    ]
  },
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
      { name: 'Discente (+3 PE)', description: 'Bônus aumenta para +2. Requer 3º círculo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Bônus aumenta para +3. Requer 4º círculo e afinidade.' }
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
    description: 'Escolha: Chamejar (Arma +1d6 fogo), Esquentar (Objeto 1d6 fogo/rodada), Extinguir (Apaga fogo, fumaça 3m) ou Modelar (Move chama, 3d6 dano ao atravessar).',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Sustentada. Reflexos metade. Ação movimento projeta labareda (4d6 energia).' },
      { name: 'Verdadeiro (+7 PE)', description: 'Como discente, labareda causa 8d6. Requer 3º círculo.' }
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
    description: '3 laços prendem o alvo (Agarrado). Pode quebrar laços (Atletismo ou Dano no laço).',
    advanced: [
      { name: 'Discente (+3 PE)', description: '6 laços. Pode prender múltiplos alvos (min 2 laços/alvo). Requer 3º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Laços explodem ao quebrar (2d6+2 dano Energia). Requer 3º círculo e afinidade.' }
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
      { name: 'Verdadeiro (+3 PE)', description: 'Afeta seres ou objetos somando até 100 espaços.' }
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
    description: '6d8 dano (metade corte/metade sangue) + Hemorragia (2d8/rodada). Fortitude reduz metade e evita hemorragia.',
    advanced: [
      { name: 'Discente (+3 PE)', description: '10d8 dano inicial, 4d8 hemorragia. Requer 3º círculo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Alvo "você", Sustentada. Seus ataques causam +4d8 e hemorragia. Requer 3º círculo e afinidade.' }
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
      { name: 'Discente (+3 PE)', description: 'Não fica desprevenido contra ameaças. +5 contra armadilhas. Requer 3º círculo.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Duração 1 dia. Requer 4º círculo.' }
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
    resistance: null,
    description: 'Todos na área ficam Surdos e não podem conjurar rituais.',
    advanced: [
      { name: 'Discente (+1 PE)', description: 'Alvo objeto. Emana silêncio de 3m. Involuntário resiste Vontade.' },
      { name: 'Verdadeiro (+3 PE)', description: 'Duração Cena. Som não sai da área (sigilo), mas dentro funciona normal. Requer 3º círculo.' }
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
    description: 'Prende entropia. Precisa concentrar no próximo turno. No 2º turno, descarrega causando dano igual ao que o alvo sofreu na rodada anterior.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Até 5 seres.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Dura 3 rodadas (acumula mais dano). Requer 4º círculo e afinidade.' }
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
      { name: 'Discente (+3 PE)', description: 'Sustentada. Esfera de invisibilidade de 3m; aliados próximos ficam invisíveis. Requer 3º círculo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Padrão, Toque, 1 ser, Sustentada. Não dissipa ao atacar. Requer 4º círculo e afinidade.' }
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
      { name: 'Discente (+3 PE)', description: 'Afeta qualquer ser (exceto sangue). Requer 3º círculo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Duração 1 dia. Requer 4º círculo e afinidade.' }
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
      { name: 'Discente (+3 PE)', description: 'Resistência Nenhuma. Faz ataque corpo a corpo junto. Soma dano e cura metade do total.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Pessoal, Cena. Gasta padrão para tocar e causar 4d6 (cura metade). Requer 4º círculo.' }
    ]
  },
  {
    id: 'invadir_mente',
    name: 'Invadir Mente',
    element: 'Conhecimento',
    circle: 2,
    execution: 'padrão',
    range: 'médio/toque',
    target: '1 ser / 2 voluntários',
    duration: 'instantânea / 1 dia',
    resistance: 'Vontade parcial',
    description: 'Escolha: Rajada Mental (6d6 Conhecimento + atordoado) OU Ligação Telepática (comunicação mental).',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Rajada 10d6. Ligação permite ver pelos olhos do alvo (gasta movimento). Requer 3º círculo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Rajada 10d6 em seres escolhidos. Ligação até 5 pessoas. Requer 4º círculo.' }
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
    description: 'Sabe direção/distância de objeto ou ser. Bloqueado por chumbo.',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Toque, 1 hora. Descobre caminho para sair/entrar em lugar.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Raio de 1km. Requer 4º círculo.' }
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
      { name: 'Verdadeiro (+7 PE)', description: 'Dura 3 rodadas (dano repetido no início do turno). Requer 3º círculo.' }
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
      { name: 'Discente (+3 PE)', description: 'Esfera 1.5m, Cena. Causa 4d6/rodada. Pode mover a esfera 9m.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Dano aumenta para 13d6. Se cair a 0 PV, vira cinzas. Requer 4º círculo.' }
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
      { name: 'Discente (+3 PE)', description: 'Afeta 5 seres. Requer 3º círculo.' },
      { name: 'Verdadeiro (+6 PE)', description: 'RD 10 e +10 resistência. Requer 4º círculo.' }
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
      { name: 'Discente (+2 PE)', description: 'DT de resistência contra rituais na área -5.' },
      { name: 'Verdadeiro (+5 PE)', description: 'Dano de rituais na área é sempre mínimo.' }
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
    description: 'Ascender (levita ser), Sopro (empurra cone 4.5m) ou Vento (cria vento forte).',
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
    execution: 'padrão',
    range: 'pessoal',
    target: 'você',
    duration: 'cena',
    resistance: null,
    description: '30 PV temporários contra dano físico. OU (Reação) RD 15 contra um ataque.',
    advanced: [
      { name: 'Discente (+3 PE)', description: '60 PV ou RD 30.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Alcance curto, 1 ser. Cúpula impenetrável. Requer 4º círculo.' }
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
      { name: 'Discente (+3 PE)', description: 'Transfere até 50 PV. Requer 3º círculo.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Transfere até 100 PV. Requer 4º círculo.' }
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
      { name: 'Verdadeiro (+7 PE)', description: 'Afeta alvos escolhidos. Requer 4º círculo e afinidade.' }
    ]
  },

  // =================================================================================
  // 3º CÍRCULO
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
      { name: 'Verdadeiro (+4 PE)', description: 'Até 24 horas atrás. Requer 4º círculo.' }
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
    description: 'Alvo deve testar Vontade todo turno; se falhar, não pode se deslocar. Se passar 2x seguidas, acaba.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Afeta seres a sua escolha. Requer 4º círculo.' }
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
    description: 'Ganha 6d6. Pode gastar para somar em testes. Se rolar 6, perde 2 SAN.',
    advanced: [
      { name: 'Discente (+4 PE)', description: 'Dados d8 (perde 3 SAN no 8). Requer 4º círculo.' },
      { name: 'Verdadeiro (+9 PE)', description: 'Dados d12 (perde 5 SAN no 12). Requer 4º círculo e afinidade.' }
    ]
  },
  {
    id: 'convocacao_instantanea',
    name: 'Convocação Instantânea',
    element: 'Energia',
    circle: 3,
    execution: 'padrão',
    range: 'ilimitado',
    target: '1 objeto até 2 espaços',
    duration: 'instantânea',
    resistance: 'Vontade anula',
    description: 'Teleporta objeto preparado para sua mão.',
    advanced: [
      { name: 'Discente (+4 PE)', description: 'Objeto de até 10 espaços.' },
      { name: 'Verdadeiro (+9 PE)', description: 'Recipiente com 10 espaços (baú, mala). Permanente. Custa 1 PE permanente.' }
    ]
  },
  {
    id: 'dissipar_ritual',
    name: 'Dissipar Ritual',
    element: 'Medo',
    circle: 3,
    execution: 'padrão',
    range: 'médio',
    target: '1 ser/objeto ou esfera 3m',
    duration: 'instantânea',
    resistance: null,
    description: 'Teste de Ocultismo para encerrar rituais ativos. Remove maldição de item por 1 dia.',
    advanced: []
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
    description: 'Teste Fortitude por turno. Falha: 4d8 dano sangue + Fraco. Sucesso: metade dano, nega fraco. 2 sucessos acabam ritual.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Seres escolhidos. Requer 4º círculo e afinidade.' }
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
    description: 'Vira monstro Grande. +5 ataque/dano, +30 PV temp. Não fala/conjura. Ataca ser mais próximo (Vontade para escolher alvo).',
    advanced: [
      { name: 'Discente (+3 PE)', description: 'Imune a atordoado, fadiga, sangramento, sono, veneno.' },
      { name: 'Verdadeiro (+9 PE)', description: '+10 ataque/dano, +50 PV. Requer 4º círculo e afinidade.' }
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
    description: 'Lê pensamentos. Você fica desprevenido. Se alvo falhar na vontade, responde pergunta com sim/não.',
    advanced: [
      { name: 'Verdadeiro (+4 PE)', description: 'Alcance ilimitado com item pessoal do alvo/foto. Requer 4º círculo.' }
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
    id: 'purgatorio',
    name: 'Purgatório',
    element: 'Sangue',
    circle: 3,
    execution: 'padrão',
    range: 'curto',
    target: 'área 6m raio',
    duration: 'sustentada',
    resistance: 'Fortitude parcial',
    description: 'Poça de sangue. Inimigos na área vulneráveis a dano físico. Sair causa 6d6 dano e teste de Fortitude (falha perde movimento).',
    advanced: []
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
      { name: 'Discente (+2 PE)', description: 'Reação. Salta 1,5m. +10 Defesa/Reflexos.' },
      { name: 'Verdadeiro (+4 PE)', description: 'Leva até 2 seres voluntários. Alcance longo.' }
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
    description: 'Tentáculos agarram quem entrar na área. Dano 4d6/rodada (impacto/morte) se agarrado.',
    advanced: [
      { name: 'Verdadeiro (+5 PE)', description: 'Raio 9m, Dano 6d6.' }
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
    description: 'Congelar (Imóvel), Derreter, Enchente (+4.5m ou +6m desl.), Evaporar (5d8 dano) ou Partir.',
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
    description: 'Amolecer (Lama/Desabamento 10d6), Modelar (Objetos/Paredes RD 8), Solidificar (Prende).',
    advanced: [
      { name: 'Discente (+3 PE)', description: '15 cubos.' },
      { name: 'Verdadeiro (+7 PE)', description: 'Afeta metal e minerais. Requer 4º círculo.' }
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
    description: 'Vê e ouve o alvo à distância através de reflexo. Teste por turno para resistir.',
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
    id: 'zerar_entropia',
    name: 'Zerar Entropia',
    element: 'Morte',
    circle: 3,
    execution: 'padrão',
    range: 'curto',
    target: '1 pessoa',
    duration: 'cena',
    resistance: 'Vontade parcial',
    description: 'Paralisa o alvo. Se passar, fica lento. Teste por turno para encerrar.',
    advanced: [
      { name: 'Discente (+4 PE)', description: 'Alvo 1 ser. Requer 4º círculo.' },
      { name: 'Verdadeiro (+11 PE)', description: 'Seres escolhidos. Requer 4º círculo e afinidade.' }
    ]
  },

  // =================================================================================
  // 4º CÍRCULO
  // =================================================================================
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
    id: 'capturar_coracao',
    name: 'Capturar o Coração',
    element: 'Sangue',
    circle: 4,
    execution: 'padrão',
    range: 'curto',
    target: '1 pessoa',
    duration: 'cena',
    resistance: 'Vontade parcial',
    description: 'Paixão doentia. Alvo obedece. Teste todo turno para se livrar.',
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
    description: 'Se falhar, SAN vai a 0 (enlouquecendo). Se passar, 10d6 mental + apavorado.',
    advanced: []
  },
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
    description: 'Domina a mente. Alvo obedece comandos. Teste por turno para resistir.',
    advanced: [
      { name: 'Discente (+5 PE)', description: 'Até 5 alvos.' },
      { name: 'Verdadeiro (+10 PE)', description: 'Até 10 alvos. Requer afinidade.' }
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
    description: 'Monstro persegue alvo. Alcance curto: Vontade (abalado). Adjacente: Fortitude (colapso 0 PV ou 6d6 Morte).',
    advanced: []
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
    description: '30d10 dano de Energia em área. Quebra itens tecnológicos (1d4 rodadas).',
    advanced: [
      { name: 'Verdadeiro (+5 PE)', description: 'Afeta apenas alvos a sua escolha.' }
    ]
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
    description: 'Bolsão temporal. Você age mas não afeta outros (nem eles te afetam).',
    advanced: []
  },
  {
    id: 'fim_inevitavel',
    name: 'Fim Inevitável',
    element: 'Morte',
    circle: 4,
    execution: 'completa',
    range: 'extremo',
    target: 'vácuo 1.5m',
    duration: '4 rodadas',
    resistance: 'Fortitude parcial',
    description: 'Buraco negro puxa seres a 90m (30m/turno). Tocar no vácuo causa 100 dano Morte.',
    advanced: [
      { name: 'Discente (+5 PE)', description: '5 rodadas. Você não é puxado. Requer afinidade.' },
      { name: 'Verdadeiro (+10 PE)', description: '6 rodadas. Escolhe imunes. Requer afinidade.' }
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
    description: 'Apaga da existência. 10d12+10 dano Conhecimento. Se cair a 0 PV, some. Resistência: 2d12 dano e debilitado.',
    advanced: [
      { name: 'Discente (+5 PE)', description: '15d12+15 dano (resistência 3d12).' },
      { name: 'Verdadeiro (+10 PE)', description: '20d12+20 dano (resistência 4d12). Requer afinidade.' }
    ]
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
    description: 'Cria clone seu. Você comanda (movimento) ou assume controle direto.',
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
    description: 'Fenda na realidade. Se falhar, cai a 0 PV e morrendo. Se passar, 10d8 medo + apavorado.',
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
    description: 'Imune a dano físico (não cai abaixo de 1 PV) e condições físicas/doenças.',
    advanced: []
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
    id: 'presenca_medo',
    name: 'Presença do Medo',
    element: 'Medo',
    circle: 4,
    execution: 'padrão',
    range: 'pessoal',
    target: 'emanação 9m',
    duration: 'sustentada',
    resistance: 'Vontade parcial',
    description: 'Quem entra sofre 5d8 mental + 5d8 medo e fica atordoado.',
    advanced: []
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
  }
];