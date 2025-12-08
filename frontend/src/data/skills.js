// Perícias de Ordem Paranormal v1.3

export const SKILLS = {
  acrobacia: {
    id: 'acrobacia',
    name: 'Acrobacia',
    attribute: 'agi',
    description: 'Equilíbrio, coordenação motora e agilidade acrobática.',
    onlyTrained: false
  },
  adestramento: {
    id: 'adestramento',
    name: 'Adestramento',
    attribute: 'pre',
    description: 'Treinar, lidar e comandar animais.',
    onlyTrained: true
  },
  artes: {
    id: 'artes',
    name: 'Artes',
    attribute: 'pre',
    description: 'Criar e avaliar obras de arte.',
    onlyTrained: false
  },
  atletismo: {
    id: 'atletismo',
    name: 'Atletismo',
    attribute: 'for',
    description: 'Esforço físico, escalar, nadar, saltar.',
    onlyTrained: false
  },
  atualidades: {
    id: 'atualidades',
    name: 'Atualidades',
    attribute: 'int',
    description: 'Conhecimento sobre eventos recentes, cultura pop e sociedade.',
    onlyTrained: false
  },
  ciencias: {
    id: 'ciencias',
    name: 'Ciências',
    attribute: 'int',
    description: 'Conhecimento em biologia, química, física e outras ciências.',
    onlyTrained: true
  },
  crime: {
    id: 'crime',
    name: 'Crime',
    attribute: 'agi',
    description: 'Arrombar fechaduras, desarmar armadilhas, furtar objetos.',
    onlyTrained: true
  },
  diplomacia: {
    id: 'diplomacia',
    name: 'Diplomacia',
    attribute: 'pre',
    description: 'Persuadir, negociar e influenciar pessoas de forma amigável.',
    onlyTrained: false
  },
  enganacao: {
    id: 'enganacao',
    name: 'Enganação',
    attribute: 'pre',
    description: 'Mentir, blefar e fingir convincentemente.',
    onlyTrained: false
  },
  fortitude: {
    id: 'fortitude',
    name: 'Fortitude',
    attribute: 'vig',
    description: 'Resistência a doenças, venenos e esforço prolongado.',
    onlyTrained: false
  },
  furtividade: {
    id: 'furtividade',
    name: 'Furtividade',
    attribute: 'agi',
    description: 'Mover-se silenciosamente e sem ser notado.',
    onlyTrained: false
  },
  iniciativa: {
    id: 'iniciativa',
    name: 'Iniciativa',
    attribute: 'agi',
    description: 'Rapidez de reação em situações de combate.',
    onlyTrained: false
  },
  intimidacao: {
    id: 'intimidacao',
    name: 'Intimidação',
    attribute: 'pre',
    description: 'Ameaçar e coagir outros.',
    onlyTrained: false
  },
  intuicao: {
    id: 'intuicao',
    name: 'Intuição',
    attribute: 'pre',
    description: 'Perceber mentiras, intenções e emoções.',
    onlyTrained: false
  },
  investigacao: {
    id: 'investigacao',
    name: 'Investigação',
    attribute: 'int',
    description: 'Procurar pistas, analisar cenas e deduzir.',
    onlyTrained: false
  },
  luta: {
    id: 'luta',
    name: 'Luta',
    attribute: 'for',
    description: 'Combate corpo a corpo e armas de luta.',
    onlyTrained: false
  },
  medicina: {
    id: 'medicina',
    name: 'Medicina',
    attribute: 'int',
    description: 'Tratar ferimentos, diagnosticar doenças e realizar cirurgias.',
    onlyTrained: true
  },
  ocultismo: {
    id: 'ocultismo',
    name: 'Ocultismo',
    attribute: 'int',
    description: 'Conhecimento sobre o paranormal, rituais e entidades.',
    onlyTrained: true
  },
  percepcao: {
    id: 'percepcao',
    name: 'Percepção',
    attribute: 'pre',
    description: 'Notar detalhes, observar o ambiente.',
    onlyTrained: false
  },
  pilotagem: {
    id: 'pilotagem',
    name: 'Pilotagem',
    attribute: 'agi',
    description: 'Dirigir veículos terrestres, aquáticos e aéreos.',
    onlyTrained: true
  },
  pontaria: {
    id: 'pontaria',
    name: 'Pontaria',
    attribute: 'agi',
    description: 'Atirar com armas de fogo e arremessar objetos.',
    onlyTrained: false
  },
  profissao: {
    id: 'profissao',
    name: 'Profissão',
    attribute: 'int',
    description: 'Conhecimento em uma profissão específica.',
    onlyTrained: true
  },
  reflexos: {
    id: 'reflexos',
    name: 'Reflexos',
    attribute: 'agi',
    description: 'Reação rápida para evitar perigos.',
    onlyTrained: false
  },
  religiao: {
    id: 'religiao',
    name: 'Religião',
    attribute: 'pre',
    description: 'Conhecimento sobre religiões e fés.',
    onlyTrained: true
  },
  sobrevivencia: {
    id: 'sobrevivencia',
    name: 'Sobrevivência',
    attribute: 'int',
    description: 'Sobreviver em ambientes selvagens, rastrear.',
    onlyTrained: false
  },
  tatica: {
    id: 'tatica',
    name: 'Tática',
    attribute: 'int',
    description: 'Estratégia em combate e planejamento.',
    onlyTrained: true
  },
  tecnologia: {
    id: 'tecnologia',
    name: 'Tecnologia',
    attribute: 'int',
    description: 'Usar, consertar e hackear tecnologia.',
    onlyTrained: true
  },
  vontade: {
    id: 'vontade',
    name: 'Vontade',
    attribute: 'pre',
    description: 'Resistência mental, determinação e sanidade.',
    onlyTrained: false
  }
};

export const getSkillById = (skillId) => SKILLS[skillId] || null;

export const getSkillsByAttribute = (attribute) => {
  return Object.values(SKILLS).filter(skill => skill.attribute === attribute);
};