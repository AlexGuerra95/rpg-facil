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

// TABELA OFICIAL V1.3 (Fixa para garantir precisão)
const CLASS_STATS_V1_3 = {
    combatente: { pv: 20, pe: 2, san: 12, pvUp: 4, peUp: 2, sanUp: 3 },
    especialista: { pv: 16, pe: 3, san: 16, pvUp: 3, peUp: 3, sanUp: 4 },
    ocultista: { pv: 12, pe: 4, san: 20, pvUp: 2, peUp: 4, sanUp: 5 }
};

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
    const spaces = item.spaces !== undefined ? parseFloat(item.spaces) : (item.slots !== undefined ? parseFloat(item.slots) : 1);
    const quantity = parseInt(item.quantity) || 1;
    return total + (spaces * quantity);
  }, 0);
};

// --- CÁLCULO DE STATUS (CORRIGIDO V1.3) ---
export const calculateDerivedStats = (character) => {
  if (!character) return { pv: 0, pe: 0, san: 0, defense: 10, maxLoad: 2, finalAttributes: {}, isOverloaded: false };

  const nex = character.nex || 5;
  const classId = character.classId || 'combatente';
  
  // Usa tabela fixa para garantir valores corretos
  const statsBase = CLASS_STATS_V1_3[classId] || CLASS_STATS_V1_3.combatente;
  
  // Níveis e Aumentos (Ex: NEX 35% = 7 Níveis no total, sendo 6 Aumentos após o inicial)
  const totalLevels = Math.floor(nex / 5); 
  const levelUps = Math.max(0, totalLevels - 1);

  const rawAttributes = character.attributes || { agi: 1, for: 1, int: 1, pre: 1, vig: 1 };
  const buffs = character.buffs || []; 
  const powers = character.powers || []; // Array de IDs (strings)
  const conditions = character.conditions || [];
  const inventory = character.inventory || [];

  // 1. Atributos Finais (Base + Buffs + Poderes passivos)
  const finalAttributes = { ...rawAttributes };
  ['agi', 'for', 'int', 'pre', 'vig'].forEach(attr => {
      finalAttributes[attr] += getBuffBonus(buffs, attr);
      finalAttributes[attr] += getPowerBonus(powers, attr); 
  });

  // Bônus Genéricos de Poderes/Buffs
  const pvBonusFlat = getBuffBonus(buffs, 'pv_max') + getPowerBonus(powers, 'pv_max');
  const peBonusFlat = getBuffBonus(buffs, 'pe_max') + getPowerBonus(powers, 'pe_max');
  const sanBonusFlat = getBuffBonus(buffs, 'san_max') + getPowerBonus(powers, 'san_max');
  const defensePowerBonus = getPowerBonus(powers, 'defense');
  const defenseBuffBonus = getBuffBonus(buffs, 'defense'); 

  // --- CÁLCULO DE VIDA (PV) ---
  // Inicial + (Aumentos x (GanhoClasse + Vigor))
  const pvInitial = statsBase.pv + finalAttributes.vig;
  const pvGain = (statsBase.pvUp + finalAttributes.vig) * levelUps;
  let pv = pvInitial + pvGain + pvBonusFlat;

  // --- CÁLCULO DE ESFORÇO (PE) ---
  // Inicial + (Aumentos x (GanhoClasse + Presença))
  const peInitial = statsBase.pe + finalAttributes.pre;
  const peGain = (statsBase.peUp + finalAttributes.pre) * levelUps;
  let pe = peInitial + peGain + peBonusFlat;

  // CORREÇÃO: Potencial Aprimorado (+1 PE por NEX, retroativo)
  const hasPotencial = powers.some(pId => {
      const p = POWERS.find(x => x.id === pId);
      return p && (p.name.toLowerCase().includes('potencial aprimorado') || pId.includes('potencial'));
  });
  if (hasPotencial) {
      pe += totalLevels; // +1 para cada 5% de NEX (Ex: NEX 35% ganha +7)
  }

  // --- CÁLCULO DE SANIDADE (SAN) ---
  // Inicial + (Aumentos x GanhoClasse) - Custo de Transcender
  const sanInitial = statsBase.san;
  let sanGain = statsBase.sanUp * levelUps;

  // Regra: Transcender não dá Sanidade naquele nível.
  // Conta quantos poderes paranormais o personagem tem.
  let paranormalPowersCount = 0;
  powers.forEach(pId => {
      const p = POWERS.find(x => x.id === pId);
      // Se for de elemento e não for de classe, conta como Transcender
      // Ignora poderes de origem (como o de Cultista Arrependido que é grátis)
      if (p && p.element && !p.isClassAbility) {
          paranormalPowersCount++;
      }
  });

  // Ajuste para Cultista Arrependido (Começa com um poder sem custo de sanidade)
  if (character.originId === 'cultista_arrependido' || character.originId === 'cultista') {
      paranormalPowersCount = Math.max(0, paranormalPowersCount - 1);
  }

  // Subtrai a sanidade que deixou de ganhar
  const sanPenalty = paranormalPowersCount * statsBase.sanUp;
  sanGain = Math.max(0, sanGain - sanPenalty);

  let san = sanInitial + sanGain + sanBonusFlat;

  // --- CÁLCULO DE DEFESA ---
  let defense = 10 + (finalAttributes.agi || 0) + defensePowerBonus + defenseBuffBonus;
  
  // Penalidades de Condição
  let defPenalty = 0;
  if (hasCondition(conditions, 'vulneravel')) defPenalty = Math.max(defPenalty, 2);
  if (hasCondition(conditions, 'caido')) defPenalty = Math.max(defPenalty, 5);
  if (hasCondition(conditions, 'desprevenido')) defPenalty = Math.max(defPenalty, 5);
  if (hasCondition(conditions, 'indefeso')) defPenalty = Math.max(defPenalty, 10);
  defense -= defPenalty;

  // Bônus de Inventário (Armaduras e Escudos)
  if (inventory) {
    let maxArmorBonus = 0;
    let shieldBonus = 0;
    let otherBonus = 0;

    inventory.forEach(item => {
      if (item.isEquipped && item.defense) {
        const defVal = parseInt(item.defense.replace('+', '')) || 0;
        let itemTotal = defVal;
        
        if (item.mods) {
            // Verifica modificações de defesa (Blindada/Reforçada)
            item.mods.forEach(mod => {
                const mId = typeof mod === 'string' ? mod : mod.id;
                if (mId.includes('blindada')) itemTotal += 2;
                if (mId.includes('reforcada')) itemTotal += 1;
            });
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

  const maxLoad = calculateInventoryCapacity(finalAttributes.for);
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
                if (item.id === 'prot_pesada' || (item.name && item.name.toLowerCase().includes('pesada'))) {
                    rd['Físico'] += 2; rd['Balístico'] += 2;
                }
                if (item.mods && item.mods.includes('mod_reforcada')) {
                    rd['Físico'] += 1; rd['Balístico'] += 1;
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

// --- MODIFICADOR DE PERÍCIA (ATUALIZADO COM BÔNUS DE ITEM) ---
export const calculateSkillModifier = (skillId, attributes, trainedSkills, powers = [], buffs = [], conditions = [], inventory = []) => {
  const skill = SKILLS[skillId];
  if (!skill) return { bonus: 0, dice: 0, degree: null };

  const attrKey = skill.attribute;
  let dice = attributes[attrKey] || 0;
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

  if (['diplomacia', 'intimidacao', 'intuicao'].includes(skillId) && powers.includes('sensitivo')) bonus += 5;
  if (skillId === 'percepcao' && powers.includes('visao_do_oculto')) bonus += 5;
  if (skillId === 'tecnologia' && powers.includes('hacker')) bonus += 5;

  // --- AUTOMACAO: BÔNUS DE ITENS EQUIPADOS ---
  // Verifica se tem item com nome da perícia (ex: "Vestimenta (Reflexos)")
  if (inventory && inventory.length > 0) {
      inventory.forEach(item => {
          if (item.isEquipped) {
              const nameLower = item.name.toLowerCase();
              const skillName = skill.name.toLowerCase();
              
              // Verifica se o nome do item contém o nome da perícia
              // Ex: "Vestimenta (Reflexos)" contem "reflexos"
              if (nameLower.includes(skillName)) {
                  let itemBonus = 2; // Bônus padrão de utensílio/vestimenta
                  // Se for Aprimorado, aumenta para 5
                  if (nameLower.includes('aprimorado') || (item.mods && item.mods.includes('mod_aprimorado'))) {
                      itemBonus = 5;
                  }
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

// --- PATENTES ---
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

    let data;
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

    // Bônus de Profissão
    const profDegree = skills['profissao'];
    if (profDegree === 'Treinado') data.limits.I = (data.limits.I || 0) + 1;
    else if (profDegree === 'Veterano') data.limits.II = (data.limits.II || 0) + 1;
    else if (profDegree === 'Expert') data.limits.III = (data.limits.III || 0) + 1;

    return data;
};

export const getPatentLimits = (arg1, arg2) => getPatentData(arg1, arg2).limits;

export const countCategoryItems = (inventory) => {
    const counts = { I: 0, II: 0, III: 0, IV: 0 };
    if (!inventory) return counts;
    inventory.forEach(item => {
        if (counts[item.category] !== undefined) counts[item.category]++;
    });
    return counts;
};
export const canUseItemCategory = (character, category) => {
  const limits = getPatentLimits(character);
  if (category === '0') return true;
  return limits[category] > 0;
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
        const extraRituals = character.powers.filter(id => id === 'aprender_ritual' || id === 'conhecimento_aprender_ritual').length;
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