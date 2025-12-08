import { CLASSES } from '../data/classes';
import { POWERS } from '../data/powers';
import { ITEMS } from '../data/items';

// Mapeamento de atributo por perícia
export const SKILL_MAPPING = {
  acrobacia: 'agi', adestramento: 'pre', artes: 'pre', atletismo: 'for',
  atualidades: 'int', ciencias: 'int', crime: 'agi', diplomacia: 'pre',
  enganacao: 'pre', fortitude: 'vig', furtividade: 'agi', iniciativa: 'agi',
  intimidacao: 'pre', intuicao: 'pre', investigacao: 'int', luta: 'for',
  medicina: 'int', ocultismo: 'int', percepcao: 'pre', pilotagem: 'agi',
  pontaria: 'agi', profissao: 'int', reflexos: 'agi', religiao: 'pre',
  sobrevivencia: 'int', tatica: 'int', tecnologia: 'int', vontade: 'pre'
};

// Quanto de SANIDADE você deixa de ganhar por escolher um poder (Transcender)
// Baseado na regra de não ganhar SAN ao upar de nível se pegar poder.
const CLASS_SANITY_COST = { 'combatente': 3, 'especialista': 4, 'ocultista': 5 };

const getPowerBonus = (powers, statName) => {
  if (!powers || !Array.isArray(powers)) return 0;
  let bonus = 0;
  powers.forEach(pId => {
    const power = POWERS.find(p => p.id === pId);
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

const hasCondition = (conditions, conditionId) => {
    if (!conditions || !Array.isArray(conditions)) return false;
    return conditions.some(c => {
        const cId = typeof c === 'string' ? c : c.id;
        return cId.toLowerCase() === conditionId.toLowerCase();
    });
};

export const calculateInventoryCapacity = (strength) => strength <= 0 ? 2 : strength * 5;

export const calculateInventorySpacesUsed = (inventory) => {
  if (!inventory) return 0;
  return inventory.reduce((total, item) => {
    let slots = item.slots !== undefined ? item.slots : 1;
    if (String(item.category) === '0') slots = 0;
    if (item.category === 'I') slots = 1;
    if (item.category === 'II') slots = 2;
    if (item.category === 'III') slots = 3;
    if (item.category === 'IV') slots = 4;
    return total + slots;
  }, 0);
};

export const calculateDerivedStats = (character) => {
  if (!character) return { pv: 0, pe: 0, san: 0, defense: 10, maxLoad: 2, finalAttributes: {}, isOverloaded: false };

  const nex = character.nex || 5;
  const classId = character.classId || 'combatente';
  const classData = CLASSES[classId];
  
  const rawAttributes = character.attributes || { agi: 1, for: 1, int: 1, pre: 1, vig: 1 };
  const buffs = character.buffs || []; 
  const powers = character.powers || [];
  const conditions = character.conditions || [];
  const inventory = character.inventory || [];

  // 1. Atributos Finais (Base + Buffs + Poderes)
  const finalAttributes = { ...rawAttributes };
  ['agi', 'for', 'int', 'pre', 'vig'].forEach(attr => {
      finalAttributes[attr] += getBuffBonus(buffs, attr);
      finalAttributes[attr] += getPowerBonus(powers, attr); 
  });

  // 2. Bônus de Poderes (ex: Sangue de Ferro)
  const pvBonusPerNex = getPowerBonus(powers, 'pv_per_nex');
  const peBonusPerNex = getPowerBonus(powers, 'pe_per_nex');
  const defensePowerBonus = getPowerBonus(powers, 'defense');
  const defenseBuffBonus = getBuffBonus(buffs, 'defense'); 

  // 3. Cálculo de PV/PE/SAN Base
  let pv = 0;
  if (classData && classData.pvFormula) {
    pv = classData.pvFormula(nex, finalAttributes.vig) + (pvBonusPerNex * nex);
    pv += getBuffBonus(buffs, 'pv_max'); 
  }

  let pe = 0;
  if (classData && classData.peFormula) {
    pe = classData.peFormula(nex, finalAttributes.pre) + (peBonusPerNex * nex);
    pe += getBuffBonus(buffs, 'pe_max');
  }

  let san = 0;
  if (classData && classData.sanFormula) {
    san = classData.sanFormula(nex);
    
    // LÓGICA DE TRANSCENDER (Custo de Sanidade)
    // Cada poder escolhido reduz a Sanidade Máxima (regra de não ganhar SAN no nível)
    // Exceto origem Cultista Arrependido que começa com um poder extra sem custo.
    let powerCount = powers.length;
    if (character.originId === 'cultista') powerCount = Math.max(0, powerCount - 1);
    
    const costPerPower = CLASS_SANITY_COST[classId] || 3;
    san = Math.max(0, san - (powerCount * costPerPower));
    
    san += getBuffBonus(buffs, 'san_max');
  }

  // 4. Defesa (Apenas itens equipados e sem stack)
  let defense = 10 + (finalAttributes.agi || 0) + defensePowerBonus + defenseBuffBonus;
  
  if (hasCondition(conditions, 'vulneravel')) defense -= 5;
  if (hasCondition(conditions, 'desprevenido')) defense -= 5;
  if (hasCondition(conditions, 'indefeso')) defense -= 10; 
  if (hasCondition(conditions, 'caido')) defense -= 5; 

  if (inventory) {
    let maxArmorBonus = 0;
    let shieldBonus = 0;
    let otherBonus = 0;

    inventory.forEach(item => {
      if (item.isEquipped && item.defense) {
        const defVal = parseInt(item.defense.replace('+', '')) || 0;
        let itemTotal = defVal;
        
        if (item.mods) {
            if (item.mods.includes('mod_blindada')) itemTotal += 2;
            if (item.mods.includes('mod_reforcada')) itemTotal += 1;
        }

        if (item.type === 'armor') {
             if (item.name.toLowerCase().includes('escudo')) shieldBonus = Math.max(shieldBonus, itemTotal);
             else maxArmorBonus = Math.max(maxArmorBonus, itemTotal);
        } else {
             otherBonus += itemTotal;
        }
      }
    });
    defense += maxArmorBonus + shieldBonus + otherBonus;
  }

  // 5. Carga
  const maxLoad = calculateInventoryCapacity(finalAttributes.for);
  const currentLoad = calculateInventorySpacesUsed(inventory);
  const isOverloaded = currentLoad > maxLoad;

  return { pv, pe, san, defense, maxLoad, finalAttributes, isOverloaded };
};

export const calculateTotalRD = (character) => {
    const rd = { 'Físico': 0, 'Balístico': 0, 'Sangue': 0, 'Morte': 0, 'Conhecimento': 0, 'Energia': 0, 'Medo': 0, 'Mental': 0 };
    const inventory = character.inventory || [];
    const powers = character.powers || [];
    const buffs = character.buffs || [];

    inventory.forEach(item => {
        if (item.isEquipped) {
            if (item.type === 'armor') {
                // Lógica simplificada para RD de armaduras pesadas/mods
                if (item.id === 'prot_pesada' || (item.name && item.name.toLowerCase().includes('pesada'))) {
                    rd['Físico'] += 2; rd['Balístico'] += 2;
                }
                if (item.mods && item.mods.includes('mod_reforcada')) {
                    rd['Físico'] += 1; rd['Balístico'] += 1;
                }
            }
            // Lógica para itens customizados com RD manual (se implementado no futuro)
            if (item.customRD) {
                Object.entries(item.customRD).forEach(([k, v]) => {
                    if (rd[k] !== undefined) rd[k] += parseInt(v) || 0;
                });
            }
        }
    });

    if (powers.includes('sangue_ferro')) { rd['Sangue'] += 2; }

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

export const calculateSkillModifier = (skillId, attributes, trainedSkills, powers = [], buffs = [], conditions = []) => {
  const skillAttr = SKILL_MAPPING[skillId] || 'int';
  const attrValue = attributes[skillAttr] || 0; 
  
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

  bonus += getPowerBonus(powers, `skill_${skillId}`);
  bonus += getBuffBonus(buffs, `skill_${skillId}`); 
  bonus += getBuffBonus(buffs, 'all_skills'); 
  
  bonus += getConditionSkillPenalty(skillId, conditions);

  return { dice: attrValue, bonus, degree };
};

// --- Funções de Condição ---
export const getConditionDicePenalty = (attribute, conditions) => {
    if (!attribute) return 0;
    const attr = attribute.toLowerCase();
    if (['for', 'agi', 'vig'].includes(attr)) {
        if (hasCondition(conditions, 'debilitado')) return 2; 
        if (hasCondition(conditions, 'fraco')) return 1;
    }
    if (['int', 'pre'].includes(attr)) {
        if (hasCondition(conditions, 'apavorado')) return 2; 
        if (hasCondition(conditions, 'abalado')) return 1;
    }
    return 0;
};

export const getConditionSkillPenalty = (skillId, conditions) => {
    let penalty = 0;
    if (skillId === 'percepcao') {
        if (hasCondition(conditions, 'cego') || hasCondition(conditions, 'surdo')) penalty -= 5;
    }
    if (skillId === 'iniciativa' && hasCondition(conditions, 'surdo')) penalty -= 5;
    if ((skillId === 'luta' || skillId === 'pontaria') && hasCondition(conditions, 'agarrado')) {
        penalty -= 2;
    }
    return penalty;
};

// --- LIMITES (ATUALIZADO) ---
export const getPatentData = (nex) => {
    if (nex < 20) return { name: 'Recruta', credit: 'Baixo', limits: { I: 2, II: 0, III: 0, IV: 0 } };
    if (nex < 40) return { name: 'Operador', credit: 'Médio', limits: { I: 3, II: 1, III: 0, IV: 0 } };
    if (nex < 55) return { name: 'Agente Especial', credit: 'Alto', limits: { I: 3, II: 2, III: 1, IV: 0 } };
    if (nex < 85) return { name: 'Oficial de Operações', credit: 'Muito Alto', limits: { I: 3, II: 3, III: 2, IV: 1 } };
    return { name: 'Agente de Elite', credit: 'Ilimitado', limits: { I: 3, II: 3, III: 3, IV: 2 } };
};
export const getPatentLimits = (nex) => getPatentData(nex).limits;

export const countCategoryItems = (inventory) => {
    const counts = { I: 0, II: 0, III: 0, IV: 0 };
    if (!inventory) return counts;
    inventory.forEach(item => {
        if (counts[item.category] !== undefined) counts[item.category]++;
    });
    return counts;
};
export const canUseItemCategory = (nex, category) => {
  const limits = getPatentLimits(nex);
  if (category === '0') return true;
  return limits[category] > 0;
};

export const calculatePELimit = (nex) => (!nex || nex < 5) ? 1 : Math.max(1, Math.floor(nex / 5));
export const calculateRitualDT = (character) => 10 + calculatePELimit(character.nex) + (character.attributes?.pre || 0);

// --- LÓGICA DE LIMITE DE RITUAIS CORRIGIDA ---
export const getRitualLimit = (character) => {
    // Só ocultista tem limite natural. Outros é 0 (só aprendem via poder)
    let limit = 0;
    if (character.classId === 'ocultista') {
        // Fórmula Correta: 3 iniciais + 1 a cada 5% de NEX (começando do 10%)
        // NEX 5 = 3
        // NEX 35 = 3 + 6 = 9 rituais
        limit = Math.floor((character.nex || 5) / 5) + 2;
        
        if (character.trail === 'graduado') limit += (character.attributes?.int || 0);
    }

    // Se tiver o poder "Aprender Ritual", ganha +1 por vez que pegou
    // Verificamos se 'conhecimento_aprender_ritual' está na lista de poderes
    if (character.powers) {
        const extraRituals = character.powers.filter(id => id === 'conhecimento_aprender_ritual').length;
        limit += extraRituals;
    }

    return limit;
};

export const getPowerLimit = (nex) => {
    let count = 0;
    if (nex >= 15) count++; if (nex >= 30) count++; if (nex >= 45) count++; if (nex >= 50) count++;
    if (nex >= 60) count++; if (nex >= 75) count++; if (nex >= 90) count++; if (nex >= 99) count++;
    return count;
};

export const calculateSkillLimit = (character) => {
    if (!character || !character.attributes) return 2;
    const int = character.attributes.int || 1;
    if (character.classId === 'combatente') return 5 + int;
    if (character.classId === 'especialista') return 9 + int;
    if (character.classId === 'ocultista') return 7 + int;
    return 2 + int;
};

export const getMaxRitualCircle = (nex) => {
    if (!nex) return 1;
    if (nex < 25) return 1;
    if (nex < 55) return 2;
    if (nex < 85) return 3;
    return 4;
};