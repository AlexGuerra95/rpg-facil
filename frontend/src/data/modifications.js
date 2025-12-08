export const MODIFICATIONS = [
  // --- MODIFICAÇÕES DE ARMAS DE FOGO ---
  { id: 'calibre_grosso', name: 'Calibre Grosso', type: 'firearm', cost: 1, effect: 'damage_dice_count', value: 1, description: '+1 dado de dano.' },
  { id: 'mira_laser', name: 'Mira Laser', type: 'firearm', cost: 1, effect: 'attack_bonus', value: 2, description: '+2 em testes de ataque.' },
  { id: 'silenciador', name: 'Silenciador', type: 'firearm', cost: 1, effect: 'stealth', value: 0, description: 'Disparos são furtivos.' },
  { id: 'tatica', name: 'Tática', type: 'firearm', cost: 1, effect: 'category_reduction', value: 0, description: 'Permite sacar como ação livre.' },
  { id: 'compensador', name: 'Compensador', type: 'firearm', cost: 1, effect: 'assist', value: 0, description: 'Facilita controle de rajadas.' },
  
  // --- MODIFICAÇÕES DE ARMAS CORPO A CORPO ---
  { id: 'cruel', name: 'Cruel', type: 'melee', cost: 1, effect: 'damage_flat', value: 2, description: '+2 no dano.' },
  { id: 'perigosa', name: 'Perigosa', type: 'melee', cost: 1, effect: 'crit_range', value: 2, description: '+2 na margem de ameaça.' },
  { id: 'alongada', name: 'Alongada', type: 'melee', cost: 1, effect: 'reach', value: 0, description: 'Aumenta o alcance em um passo.' },
  
  // --- MALDIÇÕES (UNIVERSAL) ---
  { id: 'sanguinaria', name: 'Sanguinária', type: 'all', cost: 2, effect: 'bleed', value: 0, description: 'Alvo atingido sangra (1d6 acumulativo).' },
  { id: 'vibrante', name: 'Vibrante', type: 'melee', cost: 2, effect: 'extra_attack', value: 0, description: 'Ao acertar, pode gastar 2 PE para atacar de novo.' },
  { id: 'energetica', name: 'Energética', type: 'all', cost: 2, effect: 'convert_energy', value: 0, description: 'Converte dano para Energia e ignora RD.' },
  { id: 'lancinante', name: 'Lancinante', type: 'melee', cost: 2, effect: 'extra_damage_dice', value: 1, description: '+1d8 de dano do mesmo tipo.' }
];