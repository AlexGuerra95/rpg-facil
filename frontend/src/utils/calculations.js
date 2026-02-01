import { CLASSES } from '../data/classes';
import { POWERS } from '../data/powers';
import { CONDITIONS } from '../data/conditions';
import { SKILLS } from '../data/skills';

export const SKILL_MAPPING = {
  acrobacia: 'agi', adestramento: 'pre', artes: 'pre', atletismo: 'for',
  atualidades: 'int', ciencias: 'int', crime: 'agi', diplomacia: 'pre',
  enganacao: 'pre', fortitude: 'vig', furtividade: 'agi', iniciativa: 'agi',
  intimidacao: 'pre', intuicao: 'pre', investigacao: 'int', luta: 'for',
  medicina: 'int', ocultismo: 'int', percepcao: 'pre', pilotagem: 'agi',
  pontaria: 'agi', profissao: 'int', reflexos: 'agi', religiao: 'pre',
  sobrevivencia: 'int', tatica: 'int', tecnologia: 'int', vontade: 'pre'
};

// TABELA OFICIAL V1.3
const CLASS_STATS_V1_3 = {
    combatente: { pv: 20, pe: 2, san: 12, pvUp: 4, peUp: 2, sanUp: 3 },
    especialista: { pv: 16, pe: 3, san: 16, pvUp: 3, peUp: 3, sanUp: 4 },
    ocultista: { pv: 12, pe: 4, san: 20, pvUp: 2, peUp: 4, sanUp: 5 }
};

// --- HELPER: CÁLCULO DE CATEGORIA REAL ---
const CAT_VALUES = { '0': 0, 'I': 1, 'II': 2, 'III': 3, 'IV': 4 };
const CAT_NAMES = ['0', 'I', 'II', 'III', 'IV'];

export const calculateItemCategory = (item) => {
    if (!item) return '0';
    
    let base = CAT_VALUES[item.category] || 0;
    const modsCount = item.mods ? item.mods.length : 0;
    
    // Regra v1.3: Cada modificação aumenta a categoria em 1
    let finalCat = base + modsCount;
    
    // Trava no máximo IV (4)
    if (finalCat > 4) finalCat = 4;
    
    return CAT_NAMES[finalCat] || 'IV';
};

// --- AUXILIARES DE BUSCA ---
const getPowerBonus = (powers, statName) => {
  if (!powers || !Array.isArray(powers)) return 0;
  let bonus = 0;
  powers.forEach(pId => {
    const power = typeof pId === 'object' ? pId : POWERS.find(p => p.id === pId);
    if (power && power.modifiers && power.modifiers[statName]) {
      bonus += power.modifiers[statName];
    }
  });
  return bonus;
};

const getBuffBonus = (buffs, statName) => {
    if (!buffs || !Array.isArray(buffs)) return 0;
    return buffs
        .filter(b => b.stat === statName)
        .reduce((acc, b) => acc + (parseInt(b.value) || 0), 0);
};

// Busca bônus de atributos vindos de ITENS (ex: Acessório +1 AGI)
const getInventoryAttributeBonus = (inventory, attrName) => {
    if (!inventory) return 0;
    let bonus = 0;
    inventory.forEach(item => {
        if (item.isEquipped && item.mods) {
             const nameLower = (item.name || '').toLowerCase();
             // Verifica strings simples ou objetos de mods
             const hasMod = (keyword) => item.mods.some(m => {
                 const mId = typeof m === 'string' ? m : m.id;
                 return mId && mId.toLowerCase().includes(keyword);
             });
             
             // Maldições comuns de atributo
             if (attrName === 'agi' && (hasMod('destreza') || nameLower.includes('destreza'))) bonus += 1;
             if (attrName === 'for' && (hasMod('potencia') || nameLower.includes('potência'))) bonus += 1;
             if (attrName === 'vig' && (hasMod('vitalidade') || nameLower.includes('vitalidade'))) bonus += 1;
             if (attrName === 'pre' && (hasMod('carisma') || nameLower.includes('carisma'))) bonus += 1;
             if (attrName === 'int' && (hasMod('sagasidade') || nameLower.includes('sagasidade'))) bonus += 1;
        }
    });
    return bonus;
};

const hasCondition = (conditions, conditionId) => {
    if (!conditions || !Array.isArray(conditions)) return false;
    return conditions.some(c => {
        const cId = typeof c === 'string' ? c : c.id;
        return cId.toLowerCase() === conditionId.toLowerCase();
    });
};

// --- CARGA E INVENTÁRIO ---
export const calculateInventoryCapacity = (strength, inventory = []) => {
    let base = strength <= 0 ? 2 : strength * 5;
    
    if (inventory) {
        inventory.forEach(item => {
            const name = (item.name || '').toLowerCase();
            if (name.includes('mochila militar')) base += 2;
            if (name.includes('mochila tática') || name.includes('mochila tatica')) base += 5;
        });
    }

    return base;
};

export const calculateInventorySpacesUsed = (inventory) => {
  if (!inventory) return 0;
  return inventory.reduce((total, item) => {
    const spaces = item.spaces !== undefined ? parseFloat(item.spaces) : (item.slots !== undefined ? parseFloat(item.slots) : 1);
    const quantity = parseInt(item.quantity) || 1;
    return total + (spaces * quantity);
  }, 0);
};

// --- CÁLCULO MESTRE DE STATUS (PV, PE, SAN, DEF) ---
export const calculateDerivedStats = (character) => {
  if (!character) return { pv: 0, pe: 0, san: 0, defense: 10, maxLoad: 2, finalAttributes: {}, isOverloaded: false };

  const nex = character.nex || 5;
  const classId = character.classId || 'combatente';
  const statsBase = CLASS_STATS_V1_3[classId] || CLASS_STATS_V1_3.combatente;
  
  // CORREÇÃO: Usar totalLevels para multiplicar os ganhos, igualando a lógica "Base + 8 Aumentos" para NEX 40
  const totalLevels = Math.floor(nex / 5); 
  const levelUps = totalLevels; // Ajustado para bater com a regra descrita (8 aumentos no NEX 40)

  const rawAttributes = character.attributes || { agi: 1, for: 1, int: 1, pre: 1, vig: 1 };
  const buffs = character.buffs || []; 
  const powers = character.powers || []; 
  const conditions = character.conditions || [];
  const inventory = character.inventory || [];

  // 1. CÁLCULO FINAL DE ATRIBUTOS (Base + Buffs + Poderes + Itens)
  const finalAttributes = { ...rawAttributes };
  ['agi', 'for', 'int', 'pre', 'vig'].forEach(attr => {
      finalAttributes[attr] += getBuffBonus(buffs, attr);
      finalAttributes[attr] += getPowerBonus(powers, attr);
      finalAttributes[attr] += getInventoryAttributeBonus(inventory, attr);
  });

  // 2. BÔNUS GENÉRICOS
  const pvBonusFlat = getBuffBonus(buffs, 'pv_max') + getPowerBonus(powers, 'pv_max');
  const peBonusFlat = getBuffBonus(buffs, 'pe_max') + getPowerBonus(powers, 'pe_max');
  const sanBonusFlat = getBuffBonus(buffs, 'san_max') + getPowerBonus(powers, 'san_max');
  
  const defensePowerBonus = getPowerBonus(powers, 'defense');
  const defenseBuffBonus = getBuffBonus(buffs, 'defense'); 

  // 3. VIDA (PV)
  const pvInitial = statsBase.pv + finalAttributes.vig;
  const pvGain = (statsBase.pvUp + finalAttributes.vig) * levelUps;
  let pv = pvInitial + pvGain + pvBonusFlat;

  // Sangue de Ferro (+2 PV por nível)
  const hasSangueDeFerro = powers.some(pId => {
      const pName = typeof pId === 'object' ? pId.name : (POWERS.find(x => x.id === pId)?.name || '');
      return pName && pName.toLowerCase().includes('sangue de ferro');
  });
  if (hasSangueDeFerro) {
      pv += (totalLevels * 2); 
  }

  // --- IMPLEMENTAÇÃO: CASCA GROSSA (TROPA DE CHOQUE) ---
  // +1 PV por 5% de NEX
  // Verifica se a trilha é 'tropa de choque' (normalizada)
  const trail = (character.trail || "").toLowerCase().replace(/_/g, " ");
  const isTropaDeChoque = trail.includes('tropa de choque');
  
  if (isTropaDeChoque) {
      pv += totalLevels; // +1 PV por nível (NEX/5)
  }

  // 4. ESFORÇO (PE)
  const peInitial = statsBase.pe + finalAttributes.pre;
  const peGain = (statsBase.peUp + finalAttributes.pre) * levelUps;
  let pe = peInitial + peGain + peBonusFlat;

  // Potencial Aprimorado (+1 PE por nível)
  const hasPotencial = powers.some(pId => {
      const pName = typeof pId === 'object' ? pId.name : (POWERS.find(x => x.id === pId)?.name || '');
      return (pName && pName.toLowerCase().includes('potencial aprimorado')) || (typeof pId === 'string' && pId.includes('potencial'));
  });
  if (hasPotencial) {
      pe += totalLevels; 
  }

  // 5. SANIDADE (SAN)
  const sanInitial = statsBase.san;
  let sanGain = statsBase.sanUp * levelUps;

  let paranormalPowersCount = 0;
  powers.forEach(pData => {
      const pId = typeof pData === 'string' ? pData : pData.id;
      const p = POWERS.find(x => x.id === pId) || (typeof pData === 'object' ? pData : null);
      if (p && p.element && !p.isClassAbility) {
          paranormalPowersCount++;
      }
  });

  if (character.originId === 'cultista_arrependido' || character.originId === 'cultista') {
      paranormalPowersCount = Math.max(0, paranormalPowersCount - 1);
  }

  const sanPenalty = paranormalPowersCount * statsBase.sanUp;
  sanGain = Math.max(0, sanGain - sanPenalty);

  let san = sanInitial + sanGain + sanBonusFlat;

  // 6. DEFESA
  let defense = 10 + (finalAttributes.agi || 0) + defensePowerBonus + defenseBuffBonus;
  
  let defPenalty = 0;
  if (hasCondition(conditions, 'vulneravel')) defPenalty = Math.max(defPenalty, 2);
  if (hasCondition(conditions, 'caido')) defPenalty = Math.max(defPenalty, 5);
  if (hasCondition(conditions, 'desprevenido')) defPenalty = Math.max(defPenalty, 5);
  if (hasCondition(conditions, 'indefeso')) defPenalty = Math.max(defPenalty, 10);
  defense -= defPenalty;

  if (inventory) {
    let maxArmorBonus = 0;
    let shieldBonus = 0;
    let otherBonus = 0;
    let wearingHeavyArmor = false;

    inventory.forEach(item => {
      if (item.isEquipped && item.defense) {
        const defVal = parseInt(item.defense.replace('+', '')) || 0;
        let itemTotal = defVal;
        
        if (item.mods) {
            item.mods.forEach(mod => {
                const mId = typeof mod === 'string' ? mod : mod.id;
                if (mId.includes('blindada')) itemTotal += 2;
                if (mId.includes('reforcada')) itemTotal += 1;
            });
        }

        if (item.type === 'armor') {
             if (item.name.toLowerCase().includes('escudo')) {
                 shieldBonus = Math.max(shieldBonus, itemTotal);
             } else {
                 maxArmorBonus = Math.max(maxArmorBonus, itemTotal);
                 // Verifica se é pesada para Casca Grossa
                 if (item.name.toLowerCase().includes('pesada') || item.category === 'III' || item.category === 'II') { 
                     // Simplificação: Assume pesada se tiver "pesada" no nome ou categoria alta
                     // Melhor seria ter um flag isHeavy no item, mas vamos pelo nome
                     if (item.name.toLowerCase().includes('pesada')) wearingHeavyArmor = true;
                 }
             }
        } else {
             otherBonus += itemTotal;
        }
      }
    });
    
    // --- IMPLEMENTAÇÃO: CASCA GROSSA (DEFESA) ---
    // Soma VIG na Defesa se usar armadura pesada
    if (isTropaDeChoque && wearingHeavyArmor) {
        defense += finalAttributes.vig;
    }

    defense += maxArmorBonus + shieldBonus + otherBonus;
  }

  const maxLoad = calculateInventoryCapacity(finalAttributes.for, inventory);
  const currentLoad = calculateInventorySpacesUsed(inventory);
  const isOverloaded = currentLoad > maxLoad;

  return { pv, pe, san, defense, maxLoad, finalAttributes, isOverloaded };
};

export const calculateTotalRD = (character) => {
    const rd = { 'Físico': 0, 'Balístico': 0, 'Sangue': 0, 'Morte': 0, 'Conhecimento': 0, 'Energia': 0, 'Medo': 0, 'Mental': 0 };
    const inventory = character.inventory || [];
    const buffs = character.buffs || [];

    inventory.forEach(item => {
        if (item.isEquipped) {
            if (item.type === 'armor') {
                if (item.id === 'prot_pesada' || item.name.toLowerCase().includes('pesada')) {
                    rd['Físico'] += 2; rd['Balístico'] += 2;
                }
            }
            if (item.customRD) {
                Object.entries(item.customRD).forEach(([k, v]) => {
                    if (rd[k] !== undefined) rd[k] += parseInt(v) || 0;
                });
            }
        }
    });

    buffs.forEach(buff => {
        if (buff.stat.startsWith('rd_')) {
            const type = buff.stat.replace('rd_', ''); 
            const key = type.charAt(0).toUpperCase() + type.slice(1);
            const map = { 'Fisico': 'Físico', 'Balistico': 'Balístico' };
            const realKey = map[key] || key;
            if (rd[realKey] !== undefined) rd[realKey] += parseInt(buff.value) || 0;
        }
    });
    return rd;
};

// --- MODIFICADORES E PERÍCIAS ---
export const getConditionDicePenalty = (attributeOrSkill, conditionList) => {
    if (!conditionList || conditionList.length === 0) return 0;
    
    let attribute = attributeOrSkill;
    if (SKILL_MAPPING[attributeOrSkill]) attribute = SKILL_MAPPING[attributeOrSkill];
    
    const attr = attribute ? attribute.toLowerCase() : null;
    let maxPenalty = 0;

    conditionList.forEach(condId => {
        const conditionData = CONDITIONS.find(c => c.id === condId);
        if (conditionData && conditionData.effects && conditionData.effects.dicePenalty) {
            const { dicePenalty, attributes, skills } = conditionData.effects;
            let applies = false;
            if (attributes && attributes.includes('all')) applies = true;
            else if (attr && attributes && attributes.includes(attr)) applies = true;
            else if (skills && skills.includes(attributeOrSkill)) applies = true;
            
            if (applies) {
                if (dicePenalty > maxPenalty) maxPenalty = dicePenalty;
            }
        }
    });
    return maxPenalty;
};

export const getConditionSkillPenalty = (skillId, conditionList) => {
    let penalty = 0;
    if (skillId === 'percepcao') {
        if (hasCondition(conditionList, 'cego') || hasCondition(conditionList, 'surdo')) penalty -= 5;
    }
    if (skillId === 'iniciativa') {
        if (hasCondition(conditionList, 'surdo')) penalty -= 5;
    }
    if ((skillId === 'luta' || skillId === 'pontaria') && hasCondition(conditionList, 'agarrado')) {
        penalty -= 2;
    }
    return penalty;
};

export const calculateSkillModifier = (skillId, attributes, trainedSkills, powers = [], buffs = [], conditions = [], inventory = []) => {
  const skill = SKILLS[skillId];
  if (!skill) return { bonus: 0, dice: 0, degree: null };

  const attrKey = skill.attribute;
  let dice = attributes[attrKey] || 0;
  
  if (skillId === 'luta') {
      const hasAcuidade = powers.some(p => {
          const pName = typeof p === 'object' ? p.name : (POWERS.find(x => x.id === p)?.name || '');
          return pName && (pName.toLowerCase().includes('acuidade') || pName.toLowerCase().includes('lâmina paranormal'));
      });
      if (hasAcuidade && attributes.agi > attributes.for) {
          dice = attributes.agi; 
      }
  }

  let bonus = 0;
  let degree = null;
  
  if (Array.isArray(trainedSkills)) {
    if (trainedSkills.includes(skillId)) { bonus = 5; degree = 'Treinado'; }
  } else if (trainedSkills && typeof trainedSkills === 'object') {
    degree = trainedSkills[skillId];
    if (degree === 'Treinado') bonus = 5;
    else if (degree === 'Veterano') bonus = 10;
    else if (degree === 'Expert') bonus = 15;
  }

  const powerIds = powers.map(p => typeof p === 'object' ? p.id : p);
  if (['diplomacia', 'intimidacao', 'intuicao'].includes(skillId) && powerIds.includes('sensitivo')) bonus += 5;
  if (skillId === 'percepcao' && powerIds.includes('visao_do_oculto')) bonus += 5;
  if (skillId === 'tecnologia' && powerIds.includes('hacker')) bonus += 5;
  if (skillId === 'iniciativa' && powerIds.includes('saque_rapido')) bonus += 2; 

  if (inventory && inventory.length > 0) {
      inventory.forEach(item => {
          if (item.isEquipped) {
              const nameLower = (item.name || '').toLowerCase();
              const skillName = (skill.name || '').toLowerCase();
              if (nameLower.includes(skillName)) {
                  let itemBonus = 2; 
                  const isEnhanced = nameLower.includes('aprimorado') || (item.mods && item.mods.some(m => (typeof m === 'string' ? m : m.id).includes('aprimorado')));
                  if (isEnhanced) itemBonus = 5;
                  bonus += itemBonus;
              }
          }
      });
  }

  bonus += getBuffBonus(buffs, `skill_${skillId}`); 
  bonus += getBuffBonus(buffs, 'all_skills'); 
  bonus += getConditionSkillPenalty(skillId, conditions);

  return { dice, bonus, degree };
};

// --- DADOS E FUNÇÕES DE PATENTE E LIMITES ---

export const PATENTS_DATA = {
    'Recruta': { name: 'Recruta', credit: 'Baixo', limits: { I: 2, II: 0, III: 0, IV: 0 } },
    'Operador': { name: 'Operador', credit: 'Médio', limits: { I: 3, II: 1, III: 0, IV: 0 } },
    'Agente Especial': { name: 'Agente Especial', credit: 'Médio', limits: { I: 3, II: 2, III: 1, IV: 0 } },
    'Oficial de Operações': { name: 'Oficial de Operações', credit: 'Alto', limits: { I: 3, II: 3, III: 2, IV: 1 } },
    'Agente de Elite': { name: 'Agente de Elite', credit: 'Ilimitado', limits: { I: 3, II: 3, III: 3, IV: 2 } }
};

export const getPatentData = (arg1, arg2 = null) => {
    let nex, manualPatent, skills;
    if (typeof arg1 === 'object' && arg1 !== null) {
        nex = arg1.nex || 5;
        manualPatent = arg1.patent;
        skills = arg1.trainedSkills || {};
    } else {
        nex = arg1;
        manualPatent = arg2;
        skills = {};
    }
    
    let data = PATENTS_DATA['Recruta'];
    if (manualPatent && PATENTS_DATA[manualPatent]) {
        data = { ...PATENTS_DATA[manualPatent] };
    } else {
        if (nex < 20) data = { ...PATENTS_DATA['Recruta'] };
        else if (nex < 50) data = { ...PATENTS_DATA['Operador'] };
        else if (nex < 80) data = { ...PATENTS_DATA['Agente Especial'] };
        else if (nex < 99) data = { ...PATENTS_DATA['Oficial de Operações'] };
        else data = { ...PATENTS_DATA['Agente de Elite'] };
    }

    data.limits = { ...data.limits };
    if (skills['profissao'] === 'Treinado') data.limits.I = (data.limits.I || 0) + 1;
    else if (skills['profissao'] === 'Veterano') data.limits.II = (data.limits.II || 0) + 1;
    else if (skills['profissao'] === 'Expert') data.limits.III = (data.limits.III || 0) + 1;

    return data;
};

export const getPatentLimits = (arg1, arg2) => getPatentData(arg1, arg2).limits;

// --- CONTAGEM DE ITENS COM CATEGORIA REAL ---
export const countCategoryItems = (inventory) => {
    const counts = { I: 0, II: 0, III: 0, IV: 0 };
    if (!inventory) return counts;
    inventory.forEach(item => {
        // Usa a nova função que considera modificações
        const realCat = calculateItemCategory(item);
        if (counts[realCat] !== undefined) counts[realCat]++;
    });
    return counts;
};

export const canUseItemCategory = (character, category) => {
  const limits = getPatentLimits(character);
  if (!category || category === '0') return true;
  return (limits[category] || 0) > 0;
};

export const calculatePELimit = (nex) => (!nex || nex < 5) ? 1 : Math.max(1, Math.floor(nex / 5));
export const calculateRitualDT = (character) => 10 + calculatePELimit(character.nex) + (character.attributes?.pre || 0);

export const getRitualLimit = (character) => {
    let limit = 0;
    if (character.classId === 'ocultista') {
        limit = Math.floor((character.nex || 5) / 5) + 2;
        if (character.trail === 'graduado') limit += (character.attributes?.int || 0);
    }
    if (character.powers) {
        const extraRituals = character.powers.filter(id => {
            const pId = typeof id === 'object' ? id.id : id;
            return pId === 'aprender_ritual' || pId === 'conhecimento_aprender_ritual';
        });
        limit += extraRituals;
    }
    return limit;
};

// Limite de Poderes Matemático (1 a cada 15 NEX)
export const getPowerLimit = (nex) => {
    if (!nex || nex < 15) return 0;
    return Math.floor(nex / 15);
};

export const calculateSkillLimit = (character) => {
    if (!character || !character.attributes) return 2;
    const int = character.attributes.int || 1;
    if (character.classId === 'combatente') return 5 + int;
    if (character.classId === 'especialista') return 9 + int;
    if (character.classId === 'ocultista') return 7 + int;
    return 2 + int;
};

// Limite de Perícias Veteranas (NEX 35+)
export const getVeteranoLimit = (character) => {
    if (!character || (character.nex || 0) < 35) return 0;
    const int = character.attributes?.int || 1;
    
    // Especialista: 5 + INT | Outros: 2 + INT
    const base = character.classId === 'especialista' ? 5 : 2;
    return base + int;
};

export const getMaxRitualCircle = (nex) => {
    if (!nex) return 1;
    if (nex < 25) return 1;
    if (nex < 55) return 2;
    if (nex < 85) return 3;
    return 4;
};