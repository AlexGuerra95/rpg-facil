// Classes de Ordem Paranormal v1.3

export const CLASSES = {
  combatente: {
    id: 'combatente',
    name: 'Combatente',
    description: 'Especialistas em confronto direto, com treinamento em armas e táticas de combate. Dominam diversas armas e técnicas de luta.',
    // PV: 20 inicial | +4 por nível
    pvFormula: (nex, vig) => 20 + vig + Math.floor((nex - 5) / 5) * (4 + vig),
    // PE: 2 inicial | +2 por nível
    peFormula: (nex, pre) => 2 + pre + Math.floor((nex - 5) / 5) * (2 + pre),
    // SAN: 12 inicial | +3 por nível
    sanFormula: (nex) => 12 + Math.floor((nex - 5) / 5) * 3,
    pericias: [
      'Atletismo', 'Iniciativa', 'Luta', 'Pontaria', 'Fortitude', 'Reflexos' // Ajustado para o padrão v1.3 (escolha 1 entre Luta/Pontaria e 1 entre Fort/Ref) - Mas listamos as principais
    ],
    proficiencies: ['Armas Simples', 'Armas Táticas', 'Proteções Leves'] // Base
  },
  especialista: {
    id: 'especialista',
    name: 'Especialista',
    description: 'Versáteis e habilidosos, especialistas são proficientes em diversas áreas. Excelência técnica e capacidade de adaptação são suas marcas.',
    // PV: 16 inicial | +3 por nível
    pvFormula: (nex, vig) => 16 + vig + Math.floor((nex - 5) / 5) * (3 + vig),
    // PE: 3 inicial | +3 por nível
    peFormula: (nex, pre) => 3 + pre + Math.floor((nex - 5) / 5) * (3 + pre),
    // SAN: 16 inicial | +4 por nível
    sanFormula: (nex) => 16 + Math.floor((nex - 5) / 5) * 4,
    pericias: [
      'Qualquer 7 perícias'
    ],
    proficiencies: ['Armas Simples', 'Proteções Leves']
  },
  ocultista: {
    id: 'ocultista',
    name: 'Ocultista',
    description: 'Estudantes do paranormal, ocultistas dominam rituais e conhecem os segredos obscuros da realidade. Fracos fisicamente, mas poderosos misticamente.',
    // PV: 12 inicial | +2 por nível
    pvFormula: (nex, vig) => 12 + vig + Math.floor((nex - 5) / 5) * (2 + vig),
    // PE: 4 inicial | +4 por nível
    peFormula: (nex, pre) => 4 + pre + Math.floor((nex - 5) / 5) * (4 + pre),
    // SAN: 20 inicial | +5 por nível
    sanFormula: (nex) => 20 + Math.floor((nex - 5) / 5) * 5,
    pericias: [
      'Ocultismo', 'Vontade', 'Qualquer 3 perícias'
    ],
    proficiencies: ['Armas Simples']
  }
};