// Itens de Ordem Paranormal v1.3

export const ITEM_CATEGORIES = {
  0: { name: 'Nenhuma', spaces: 0 },
  I: { name: 'I', spaces: 1 },
  II: { name: 'II', spaces: 2 },
  III: { name: 'III', spaces: 3 },
  IV: { name: 'IV', spaces: 4 }
};

export const ITEMS = [
  // ================= ARMAS CORPO A CORPO =================
  { id: 'faca', name: 'Faca', type: 'weapon', category: 'I', damage: '1d4', damageType: 'Corte', critical: '19/x2', range: 'Curto', description: 'Ágil e discreta.', image: '/items/faca.png' },
  { id: 'martelo', name: 'Martelo', type: 'weapon', category: 'I', damage: '1d6', damageType: 'Impacto', critical: 'x2', range: 'Curto', description: 'Ferramenta pesada.', image: '/items/martelo.png' },
  { id: 'bastao', name: 'Bastão', type: 'weapon', category: 'I', damage: '1d6', damageType: 'Impacto', critical: 'x2', range: 'Curto', description: 'Taco de beisebol ou cassetete.', image: '/items/bastao.png' },
  { id: 'machete', name: 'Machete', type: 'weapon', category: 'I', damage: '1d6', damageType: 'Corte', critical: '19/x2', range: 'Curto', description: 'Lâmina de mato.', image: '/items/machete.png' },
  { id: 'espada', name: 'Espada', type: 'weapon', category: 'I', damage: '1d8', damageType: 'Corte', critical: '19/x2', range: 'Curto', description: 'Lâmina longa e afiada.', image: '/items/espada.png' },
  { id: 'katana', name: 'Katana', type: 'weapon', category: 'II', damage: '1d10', damageType: 'Corte', critical: '19/x2', range: 'Curto', description: 'Espada curva oriental. Uma mão ou duas.', image: '/items/katana.png' },
  { id: 'acha', name: 'Acha', type: 'weapon', category: 'I', damage: '1d12', damageType: 'Corte', critical: 'x3', range: 'Curto', description: 'Machado grande e brutal.', image: '/items/acha.png' },
  { id: 'marreta', name: 'Marreta', type: 'weapon', category: 'I', damage: '1d12', damageType: 'Impacto', critical: 'x2', range: 'Curto', description: 'Quebra paredes e ossos.', image: '/items/marreta.png' },
  { id: 'montante', name: 'Montante', type: 'weapon', category: 'II', damage: '2d6', damageType: 'Corte', critical: '19/x2', range: 'Curto', description: 'Espada gigante de duas mãos.', image: '/items/montante.png' },
  { id: 'nunchaku', name: 'Nunchaku', type: 'weapon', category: 'I', damage: '1d8', damageType: 'Impacto', critical: 'x2', range: 'Curto', description: 'Ágil. +2 em testes de manobra.', image: '/items/nunchaku.png' },
  { id: 'cacetete', name: 'Cassetete', type: 'weapon', category: 'I', damage: '1d6', damageType: 'Impacto', critical: '20/x2', range: 'Curto', description: 'Bastão de segurança.', image: '/items/cacetete.png' },
  { id: 'soco_ingles', name: 'Soco Inglês', type: 'weapon', category: '0', damage: '1d4', damageType: 'Impacto', critical: 'x2', range: 'Curto', description: 'Permite socar com mais força.', image: '/items/soco_ingles.png' },
  { id: 'bastao_eletrico', name: 'Bastão Elétrico', type: 'weapon', category: 'I', damage: '1d6', damageType: 'Eletricidade', critical: 'x2', range: 'Curto', description: 'Atordoa ao acertar.', image: '/items/bastao_eletrico.png' },

  // ================= ARMAS DE FOGO =================
  { id: 'revolver', name: 'Revólver', type: 'weapon', category: 'I', damage: '2d6', damageType: 'Balístico', critical: '19/x3', range: 'Curto', description: 'Confiável e clássico.', image: '/items/revolver.png' },
  { id: 'pistola', name: 'Pistola', type: 'weapon', category: 'I', damage: '1d12', damageType: 'Balístico', critical: '18/x2', range: 'Curto', description: 'Leve e rápida.', image: '/items/pistola.png' },
  { id: 'pistola_pesada', name: 'Pistola Pesada', type: 'weapon', category: 'II', damage: '1d8', damageType: 'Balístico', critical: '19/x2', range: 'Médio', description: 'Pistola de grosso calibre (Desert Eagle).', image: '/items/pistola_pesada.png' },
  { id: 'fuzil_caça', name: 'Fuzil de Caça', type: 'weapon', category: 'I', damage: '2d8', damageType: 'Balístico', critical: '19/x3', range: 'Médio', description: 'Rifle de ferrolho antigo.', image: '/items/fuzil_caca.png' },
  { id: 'submetralhadora', name: 'Submetralhadora', type: 'weapon', category: 'I', damage: '2d6', damageType: 'Balístico', critical: '19/x3', range: 'Curto', description: 'Automática leve. Rajada.', image: '/items/submetralhadora.png' },
  { id: 'espingarda', name: 'Espingarda', type: 'weapon', category: 'I', damage: '4d6', damageType: 'Balístico', critical: 'x3', range: 'Curto', description: 'Devastadora a curta distância.', image: '/items/espingarda.png' },
  { id: 'escopeta', name: 'Escopeta', type: 'weapon', category: 'II', damage: '1d10', damageType: 'Balístico', critical: '20/x2', range: 'Curto', description: 'Ação de bombeamento.', image: '/items/escopeta.png' },
  { id: 'fuzil_assalto', name: 'Fuzil de Assalto', type: 'weapon', category: 'II', damage: '2d10', damageType: 'Balístico', critical: '19/x3', range: 'Médio', description: 'O padrão militar. Versátil.', image: '/items/fuzil_assalto.png' },
  { id: 'fuzil_precisao', name: 'Fuzil de Precisão', type: 'weapon', category: 'III', damage: '2d10', damageType: 'Balístico', critical: '19/x3', range: 'Longo', description: 'Sniper. Precisa mirar.', image: '/items/fuzil_precisao.png' },
  { id: 'metralhadora', name: 'Metralhadora', type: 'weapon', category: 'III', damage: '2d12', damageType: 'Balístico', critical: 'x3', range: 'Médio', description: 'Pesada. Apoio necessário.', image: '/items/metralhadora.png' },
  { id: 'bazuca', name: 'Bazuca', type: 'weapon', category: 'IV', damage: '10d8', damageType: 'Impacto', critical: 'x2', range: 'Médio', description: 'Explosiva. Uso único por recarga.', image: '/items/bazuca.png' },
  { id: 'lanca_chamas', name: 'Lança-Chamas', type: 'weapon', category: 'III', damage: '6d6', damageType: 'Fogo', critical: '-', range: 'Curto', description: 'Cone de fogo. Acerta área.', image: '/items/lanca_chamas.png' },
  { id: 'arco', name: 'Arco Composto', type: 'weapon', category: 'I', damage: '1d10', damageType: 'Perfuração', critical: 'x3', range: 'Médio', description: 'Silencioso. Requer duas mãos.', image: '/items/arco.png' },
  { id: 'besta', name: 'Besta', type: 'weapon', category: 'I', damage: '1d12', damageType: 'Perfuração', critical: '19/x2', range: 'Médio', description: 'Recarga lenta. Dano alto.', image: '/items/besta.png' },

  // ================= PROTEÇÕES =================
  { id: 'prot_leve', name: 'Proteção Leve', type: 'armor', category: 'I', defense: '+2', description: 'Couro reforçado ou colete kevlar simples.', image: '/items/prot_leve.png' },
  { id: 'prot_pesada', name: 'Proteção Pesada', type: 'armor', category: 'III', defense: '+5', description: 'Traje tático completo. -2 em Perícias de Agilidade.', image: '/items/prot_pesada.png' },
  { id: 'escudo', name: 'Escudo', type: 'armor', category: 'I', defense: '+2', description: 'Pode ser empunhado com uma mão.', image: '/items/escudo.png' },
  { id: 'colete_pesado', name: 'Colete Pesado', type: 'armor', category: 'II', defense: '+4', description: 'Proteção reforçada.', image: '/items/colete_pesado.png' },
  { id: 'armadura_tatica', name: 'Armadura Tática', type: 'armor', category: 'III', defense: '+6', description: 'Blindagem completa.', image: '/items/armadura_tatica.png' },

  // ================= MODIFICAÇÕES (ARMAS) =================
  { id: 'mod_alongada', name: 'Mod: Alongada', type: 'equipment', category: 'II', description: 'Aumenta o alcance e +2 dano.' },
  { id: 'mod_calibre', name: 'Mod: Calibre Grosso', type: 'equipment', category: 'II', description: '+1 dado de dano da arma.' },
  { id: 'mod_certeira', name: 'Mod: Certeira', type: 'equipment', category: 'I', description: '+1 no teste de ataque.' },
  { id: 'mod_compensador', name: 'Mod: Compensador', type: 'equipment', category: 'I', description: 'Facilita controlar rajadas.' },
  { id: 'mod_cruel', name: 'Mod: Cruel', type: 'equipment', category: 'I', description: '+2 na rolagem de dano.' },
  { id: 'mod_discreta', name: 'Mod: Discreta', type: 'equipment', category: 'I', description: '+5 para esconder a arma (Crime).' },
  { id: 'mod_ergonomica', name: 'Mod: Ergonômica', type: 'equipment', category: 'I', description: 'Pode sacar como ação livre.' },
  { id: 'mod_mira', name: 'Mod: Mira Laser', type: 'equipment', category: 'I', description: '+2 em testes de ataque.' },
  { id: 'mod_perigosa', name: 'Mod: Perigosa', type: 'equipment', category: 'I', description: '+2 na margem de ameaça.' },
  { id: 'mod_silenciador', name: 'Mod: Silenciador', type: 'equipment', category: 'I', description: 'Disparos furtivos (+5 furtividade).' },
  { id: 'mod_tatica', name: 'Mod: Tática', type: 'equipment', category: 'I', description: 'Pode sacar como ação livre ou +1 em iniciativa.' },
  { id: 'mod_injetor', name: 'Mod: Injetor', type: 'equipment', category: 'I', description: 'Injeta veneno/droga ao acertar corpo a corpo.' },

  // ================= MODIFICAÇÕES (PROTEÇÃO/ACESSÓRIOS) =================
  { id: 'mod_blindada', name: 'Mod: Blindada', type: 'equipment', category: 'II', description: '+2 na Defesa (Proteções).' },
  { id: 'mod_reforcada', name: 'Mod: Reforçada', type: 'equipment', category: 'I', description: '+1 na Defesa ou RD 1.' },
  { id: 'mod_sob_medida', name: 'Mod: Sob Medida', type: 'equipment', category: 'I', description: 'Reduz penalidade de carga ou agilidade.' },

  // ================= MUNIÇÕES ESPECIAIS =================
  { id: 'mun_dumdum', name: 'Munição Dum Dum', type: 'equipment', category: 'I', description: 'Aumenta multiplicador de crítico em +1.' },
  { id: 'mun_explosiva', name: 'Munição Explosiva', type: 'equipment', category: 'II', description: 'Causa +2d6 de dano extra.' },

  // ================= MALDIÇÕES (PARANORMAL) =================
  // Armas
  { id: 'mald_energetica', name: 'Maldição: Energética', type: 'equipment', category: 'II', description: 'Dano vira Energia, ignora RD, +5 acerto.' },
  { id: 'mald_lancinante', name: 'Maldição: Lancinante', type: 'equipment', category: 'II', description: 'Adiciona +1d8 de dano do mesmo tipo.' },
  { id: 'mald_sanguinaria', name: 'Maldição: Sanguinária', type: 'equipment', category: 'II', description: 'Alvo sangra (1d6 cumulativo). Vira 2d6, 3d6...' },
  { id: 'mald_vibrante', name: 'Maldição: Vibrante', type: 'equipment', category: 'II', description: 'Pode gastar 2 PE para atacar de novo se acertar.' },
  { id: 'mald_predadora', name: 'Maldição: Predadora', type: 'equipment', category: 'II', description: 'Dobra a margem de ameaça e o crítico.' },
  { id: 'mald_ritualistica', name: 'Maldição: Ritualística', type: 'equipment', category: 'II', description: 'A arma funciona como componente de ritual.' },
  
  // Proteções
  { id: 'mald_abascanto', name: 'Maldição: Abascanto', type: 'equipment', category: 'II', description: '+5 resistência a dano paranormal.' },
  { id: 'mald_cinetica', name: 'Maldição: Cinética', type: 'equipment', category: 'II', description: 'Devolve dano corpo a corpo (1d10).' },
  { id: 'mald_repulsora', name: 'Maldição: Repulsora', type: 'equipment', category: 'II', description: 'Empurra inimigos que erram o ataque.' },
  
  // Acessórios
  { id: 'mald_sagacidade', name: 'Maldição: Sagacidade', type: 'equipment', category: 'II', description: '+1 em Intelecto.' },
  { id: 'mald_pujanca', name: 'Maldição: Pujança', type: 'equipment', category: 'II', description: '+1 em Força.' },
  { id: 'mald_destreza', name: 'Maldição: Destreza', type: 'equipment', category: 'II', description: '+1 em Agilidade.' },
  { id: 'mald_vigor', name: 'Maldição: Vigor', type: 'equipment', category: 'II', description: '+1 em Vigor.' },
  { id: 'mald_carisma', name: 'Maldição: Carisma', type: 'equipment', category: 'II', description: '+1 em Presença.' },

  // ================= EQUIPAMENTOS GERAIS =================
  { id: 'municao_curta', name: 'Munição Curta', type: 'equipment', category: '0', description: 'Para pistolas e submetralhadoras.' },
  { id: 'municao_longa', name: 'Munição Longa', type: 'equipment', category: '0', description: 'Para fuzis e espingardas.' },
  { id: 'kit_medico', name: 'Kit Médico', type: 'equipment', category: 'I', description: 'Necessário para usar Medicina em combate.' },
  { id: 'kit_pericia', name: 'Kit de Perícia', type: 'equipment', category: '0', description: 'Ferramentas para Crime, Tecnologia, etc.' },
  { id: 'vestimenta', name: 'Vestimenta', type: 'equipment', category: 'I', description: 'Roupa ou acessório que dá +2 em uma perícia.' },
  { id: 'utensilio', name: 'Utensílio', type: 'equipment', category: 'II', description: 'Ferramenta aprimorada que dá +2 em uma perícia.' },
  { id: 'cicatrizante', name: 'Cicatrizante', type: 'equipment', category: '0', description: 'Consumível. Cura 2d8+2 PV.' },
  { id: 'componentes', name: 'Componentes Ritualísticos', type: 'equipment', category: '0', description: 'Necessário para conjurar rituais.' },
  { id: 'lanterna', name: 'Lanterna', type: 'equipment', category: '0', description: 'Ilumina cone curto.' },
  { id: 'mascara_gas', name: 'Máscara de Gás', type: 'equipment', category: 'I', description: 'Imune a venenos inaláveis.' },
  { id: 'radio', name: 'Rádio Comunicador', type: 'equipment', category: 'I', description: 'Comunicação à distância.' },
  { id: 'corda', name: 'Corda (15m)', type: 'equipment', category: 'I', description: 'Corda resistente de nylon.' },
  { id: 'mochila', name: 'Mochila', type: 'equipment', category: 'I', description: 'Aumenta capacidade de carga em +2 espaços.' },
  { id: 'algemas', name: 'Algemas', type: 'equipment', category: 'I', description: 'Restringir movimentos de uma pessoa.' },
  { id: 'kit_arrombamento', name: 'Kit de Arrombamento', type: 'equipment', category: 'II', description: '+5 em testes de Crime para abrir fechaduras.' },
  { id: 'laptop', name: 'Laptop', type: 'equipment', category: 'I', description: 'Computador portátil para pesquisas e hackear.' },
  { id: 'camera', name: 'Câmera', type: 'equipment', category: 'I', description: 'Registrar imagens e vídeos.' },
  { id: 'binoculo', name: 'Binóculo', type: 'equipment', category: 'I', description: 'Visão aprimorada à distância.' },
  { id: 'simbolo_protetor', name: 'Símbolo Protetor', type: 'equipment', category: 'II', description: '+2 em testes de Vontade contra efeitos paranormais.' },
  { id: 'livro_oculto', name: 'Livro Oculto', type: 'equipment', category: 'II', description: 'Contém conhecimento paranormal. +5 em Ocultismo se consultado.' },
  { id: 'granada', name: 'Granada Frag.', type: 'equipment', category: 'II', description: 'Explode 6m raio. 4d6 dano perfuração.' },
  { id: 'granada_fumaca', name: 'Granada Fumaça', type: 'equipment', category: 'I', description: 'Cria nuvem de fumaça (camuflagem total).' }
];

export const getItemById = (itemId) => ITEMS.find(item => item.id === itemId) || null;
export const getItemsByCategory = (category) => ITEMS.filter(item => item.category === category);
export const getItemsByType = (type) => ITEMS.filter(item => item.type === type);