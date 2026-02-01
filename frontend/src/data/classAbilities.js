// src/data/classAbilities.js

export const CLASS_ABILITIES = {
  // --- COMBATENTE (BASE) ---
  combatente: [
    { nex: 10, name: 'Ataque Especial', description: 'Gasta 2 PE para +5 no teste de ataque ou dano.', type: 'active', cost: 2 },
    { nex: 40, name: 'Ataque Especial (Aprimorado)', description: 'Bônus aumenta para +10. Pode gastar +PE para +10.', type: 'passive' },
    { nex: 65, name: 'Ataque Especial (Superior)', description: 'Bônus aumenta para +15.', type: 'passive' },
    { nex: 99, name: 'Ataque Especial (Lendário)', description: 'Bônus aumenta para +20.', type: 'passive' }
  ],
  // Trilhas de Combatente
  aniquilador: [
    { nex: 10, name: 'A Favorita', description: 'Escolha uma arma. Ela tem Categoria -1 e ocupa 1 espaço a menos.', type: 'passive' },
    { nex: 40, name: 'Técnica Letal', description: 'A margem de ameaça da sua arma favorita aumenta em +2.', type: 'passive' },
    { nex: 65, name: 'Matador', description: 'Aumenta o multiplicador de crítico da favorita em +1x.', type: 'passive' },
    { nex: 99, name: 'Sublime', description: 'Quando faz um ataque com a favorita, ignora a RD do alvo.', type: 'passive' }
  ],
  'comandante de campo': [
    { nex: 10, name: 'Inspirar Confiança', description: 'Ação de movimento e 2 PE: Aliados em alcance curto ganham +1d20 em testes.', type: 'active', cost: 2 },
    { nex: 40, name: 'Estrategista', description: 'Pode usar INT em vez de PRE para Iniciativa. Inspirar Confiança gera PE temporários.', type: 'passive' },
    { nex: 65, name: 'Brecha na Guarda', description: 'Quando acerta um ataque, o próximo aliado ganha +1d20 no ataque contra o mesmo alvo.', type: 'passive' },
    { nex: 99, name: 'Oficial Comandante', description: 'Gasta 5 PE: Todos aliados em alcance médio ganham uma ação padrão extra.', type: 'active', cost: 5 }
  ],
  guerreiro: [
    { nex: 10, name: 'Técnica de Combate', description: 'Ganha proficiência em armas táticas. Crítico +2 na margem ou +1x no multiplicador (escolha).', type: 'passive' },
    { nex: 40, name: 'Revidar', description: 'Ao bloquear, pode gastar 2 PE para contra-atacar imediatamente.', type: 'active', cost: 2 },
    { nex: 65, name: 'Força Opressora', description: 'Soma sua FOR no dano de ataques corpo a corpo.', type: 'passive' },
    { nex: 99, name: 'Potência Máxima', description: 'Gasta 5 PE para dobrar o dano de um ataque corpo a corpo.', type: 'active', cost: 5 }
  ],
  'operações especiais': [
    { nex: 10, name: 'Iniciativa Aprimorada', description: '+5 na Iniciativa. Pode sacar armas como ação livre.', type: 'passive' },
    { nex: 40, name: 'Ataque Extra', description: 'Gasta 2 PE para fazer um ataque adicional na ação padrão.', type: 'active', cost: 2 },
    { nex: 65, name: 'Surto de Adrenalina', description: 'Gasta 5 PE para ganhar uma ação padrão extra no turno.', type: 'active', cost: 5 },
    { nex: 99, name: 'Sempre Alerta', description: 'Você nunca fica surpreendido. Recebe +1 ação padrão na primeira rodada.', type: 'passive' }
  ],
  'tropa de choque': [
    { nex: 10, name: 'Casca Grossa', description: '+1 PV por NEX. Soma VIG na Defesa se usar armadura pesada.', type: 'passive' },
    { nex: 40, name: 'Cai Dentro', description: 'Ao ser atingido, gasta 2 PE para ganhar RD 5 contra aquele dano.', type: 'active', cost: 2 },
    { nex: 65, name: 'Duro de Matar', description: 'Ao sofrer dano letal, gasta 2 PE para ficar com 1 PV (1x por cena).', type: 'active', cost: 2 },
    { nex: 99, name: 'Muralha', description: 'Ganha resistência a dano 10 contra tudo.', type: 'passive' }
  ],

  // --- ESPECIALISTA (BASE) ---
  especialista: [
    { 
      nex: 10, 
      name: 'Eclético', 
      description: 'Gasta 2 PE para receber benefícios de treinamento em perícia não treinada.', 
      type: 'active', 
      cost: 2 
    },
    { 
      nex: 10, // Exibido desde o início, mas o texto explica a progressão
      name: 'Perito', 
      description: 'Escolha 2 perícias: ganha +1d6 nelas. (Em NEX 25% o bônus sobe para 1d8, em NEX 55% para 1d10 e em NEX 85% para 1d12).', 
      type: 'passive' 
    },
    { 
      nex: 40, 
      name: 'Engenhosidade', // Nova habilidade adicionada (CORREÇÃO DE REGRA)
      description: 'Ao usar Eclético, pode gastar +2 PE para receber os benefícios de Veterano na perícia.', 
      type: 'passive' 
    },
    { 
      nex: 40, 
      name: 'Aumento de Atributo', 
      description: 'Aumenta um atributo em +1.', 
      type: 'passive' 
    },
    { 
      nex: 50, 
      name: 'Aumento de Atributo', 
      description: 'Aumenta um atributo em +1.', 
      type: 'passive' 
    },
    { 
      nex: 65, 
      name: 'Ingenosidade (Aprimorada)', 
      description: 'Gasta 2 PE para somar seu INT em um teste de perícia.', 
      type: 'active', 
      cost: 2 
    },
    { 
      nex: 99, 
      name: 'Mestre em Tudo', 
      description: 'Qualquer perícia treinada vira Expert (+15).', 
      type: 'passive' 
    }
  ],
  // Trilhas de Especialista
  'atirador de elite': [
    { nex: 10, name: 'Mira de Elite', description: 'Proficiência com armas de fogo táticas. Soma INT no dano com armas de fogo.', type: 'passive' },
    { nex: 40, name: 'Disparo Letal', description: 'Pode gastar 2 PE para aumentar a margem de ameaça em +2.', type: 'active', cost: 2 },
    { nex: 65, name: 'Atirar para Matar', description: 'Pode gastar 2 PE para somar dados extras de dano do mesmo tipo da arma.', type: 'active', cost: 2 },
    { nex: 99, name: 'Tiro de Mestre', description: 'Ignora imunidade a crítico e resistências a dano balístico.', type: 'passive' }
  ],
  infiltrador: [
    { 
      nex: 10, 
      name: 'Ataque Furtivo', 
      description: '1x por rodada, causa +1d6 dano em alvo desprevenido ou flanqueado. (Aumenta para +2d6 em NEX 40%, +3d6 em NEX 65% e +4d6 em NEX 90%).', 
      type: 'passive' 
    },
    { 
      nex: 40, 
      name: 'Gatuno', 
      description: '+5 em Atletismo e Crime. Pode se mover normal furtivo sem penalidade.', // CORRIGIDO: Era Furtividade, agora é Atletismo
      type: 'passive' 
    },
    { nex: 65, name: 'Assassinar', description: 'Gasta ação completa e 3 PE: ataque causa dano massivo ou mata alvo vulnerável.', type: 'active', cost: 3 },
    { nex: 99, name: 'Sombra Fugaz', description: 'Gasta 5 PE para ficar invisível por uma cena.', type: 'active', cost: 5 }
  ],
  'médico de campo': [
    { nex: 10, name: 'Paramédico', description: 'Ação padrão: Cura 2d10+VIG PV em adjacente. Custo 2 PE.', type: 'active', cost: 2 },
    { nex: 40, name: 'Equipe de Trauma', description: 'Pode usar Paramédico como ação de movimento. Cura remove condições.', type: 'passive' },
    { nex: 65, name: 'Resgate', description: 'Pode reviver personagem morrendo com Medicina (DT 20).', type: 'active', cost: 0 },
    { nex: 99, name: 'Lázaro', description: 'Gasta 10 PE: Traz de volta à vida alguém morto recentemente.', type: 'active', cost: 10 }
  ],
  negociador: [
    { nex: 10, name: 'Eloquência', description: 'Afeta atitude de NPCs. Pode fazer teste de Diplomacia como ação completa.', type: 'passive' },
    { nex: 40, name: 'Discurso Motivador', description: 'Gasta 2 PE: Aliados ganham PE temporários igual seu PRE.', type: 'active', cost: 2 },
    { nex: 65, name: 'Eu Já Sabia', description: 'Gasta 2 PE para ganhar +1d20 em teste de resistência.', type: 'active', cost: 2 },
    { nex: 99, name: 'Truque de Mestre', description: 'Pode gastar 5 PE para forçar um NPC a obedecer uma ordem.', type: 'active', cost: 5 }
  ],
  técnico: [
    { nex: 10, name: 'Inventário Otimizado', description: '+5 espaços de carga. Categoria I conta como 0 para espaço.', type: 'passive' },
    { nex: 40, name: 'Remendão', description: 'Pode gastar 1 PE para consertar item ou improvisar ferramenta.', type: 'active', cost: 1 },
    { nex: 65, name: 'Preparado', description: 'Pode gastar 2 PE para sacar um item qualquer (mesmo que não tenha) de Categoria I.', type: 'active', cost: 2 },
    { nex: 99, name: 'Mochila de Utilidades', description: 'Qualquer item de Categoria II ou menor ocupa 0 espaço.', type: 'passive' }
  ],

  // --- OCULTISTA (BASE) ---
  ocultista: [
    { nex: 10, name: 'Escolhido pelo Outro Lado', description: 'Pode lançar rituais de 1º Círculo. Resiste a efeitos paranormais melhor.', type: 'passive' },
    { nex: 40, name: 'Escolhido (Aprimorado)', description: 'DT de rituais aumenta. Custo de rituais diminui em -1 PE.', type: 'passive' },
    { nex: 65, name: 'Escolhido (Superior)', description: 'Resistência a dano paranormal aumenta.', type: 'passive' },
    { nex: 99, name: 'Escolhido (Lendário)', description: 'Pode lançar rituais de 4º Círculo sem custo de componentes.', type: 'passive' }
  ],
  // Trilhas de Ocultista
  conduíte: [
    { nex: 10, name: 'Ampliar Ritual', description: 'Gasta +2 PE para aumentar o alcance do ritual em um passo ou dobrar a área.', type: 'active', cost: 2 },
    { nex: 40, name: 'Acelerar Ritual', description: 'Gasta +4 PE para lançar ritual como ação livre (1x por rodada).', type: 'active', cost: 4 },
    { nex: 65, name: 'Potencializar Ritual', description: 'Gasta +2 PE para rolar +2 dados de dano ou cura.', type: 'active', cost: 2 },
    { nex: 99, name: 'Mestre dos Rituais', description: 'Rituais não consomem limite de PE por turno.', type: 'passive' }
  ],
  flagelador: [
    { nex: 10, name: 'Poder do Sangue', description: 'Pode gastar PV em vez de PE para conjurar rituais (1 PV = 1 PE).', type: 'passive' },
    { nex: 40, name: 'Abraçar a Dor', description: 'Ao sofrer dano, recupera PE igual à metade do dano sofrido.', type: 'passive' },
    { nex: 65, name: 'Absorver Agonia', description: 'Gasta 2 PE reação: Reduz dano sofrido pela metade.', type: 'active', cost: 2 },
    { nex: 99, name: 'Medo Tangível', description: 'Você é imune a medo. Inimigos próximos sofrem penalidade.', type: 'passive' }
  ],
  graduado: [
    { nex: 10, name: 'Saber Ampliado', description: 'Aprende +1 ritual de cada círculo que tiver acesso. Soma INT no limite de PE.', type: 'passive' },
    { nex: 40, name: 'Grimório', description: 'Pode preparar rituais no grimório. Custo de rituais -1 PE.', type: 'passive' },
    { nex: 65, name: 'Eficácia Mística', description: 'Soma INT no dano e cura de rituais.', type: 'passive' },
    { nex: 99, name: 'Conhecimento Proibido', description: 'Aprende qualquer ritual de qualquer elemento.', type: 'passive' }
  ],
  intuitivo: [
    { nex: 10, name: 'Mente Sã', description: 'Ganha resistência a dano mental e +5 em Vontade.', type: 'passive' },
    { nex: 40, name: 'Presença Aterradora', description: 'Gasta 2 PE: Inimigos em alcance curto devem passar em Vontade ou ficam Abalados.', type: 'active', cost: 2 },
    { nex: 65, name: 'Inabalável', description: 'Imune a condições mentais (exceto loucura).', type: 'passive' },
    { nex: 99, name: 'Iluminação', description: 'Recupera 10 PE por rodada.', type: 'passive' }
  ],
  'lâmina paranormal': [
    { nex: 10, name: 'Lâmina Maldita', description: 'Pode usar Ocultismo em vez de Luta para ataques corpo a corpo com armas amaldiçoadas.', type: 'passive' },
    { nex: 40, name: 'Gladiador Paranormal', description: 'Gasta 2 PE para, ao acertar ataque, lançar ritual de toque como ação livre.', type: 'active', cost: 2 },
    { nex: 65, name: 'Conjurador Marcial', description: 'Quando lança um ritual, pode fazer um ataque como ação livre.', type: 'passive' },
    { nex: 99, name: 'Lâmina do Medo', description: 'Seus ataques corpo a corpo ignoram imunidades e resistências.', type: 'passive' }
  ]
};