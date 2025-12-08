import { ITEMS } from '../data/items';

const CATEGORY_MAP = { '0': 0, 'I': 1, 'II': 2, 'III': 3, 'IV': 4 };
const REVERSE_CATEGORY_MAP = { 0: '0', 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'IV+', 6: 'IV++' };

export const calculateItemStats = (item) => {
    // Se não tiver modificações, retorna o original
    if (!item.mods || item.mods.length === 0) return item;

    let newItem = { ...item };
    let totalCategoryCost = CATEGORY_MAP[item.category] || 1;
    
    // --- PARSING DE ARMAS (DANO/CRÍTICO) ---
    let damageStr = item.damage || "0d0";
    let diceCount = 0;
    let diceFace = 0;
    let flatDamage = 0;

    const damageMatch = damageStr.match(/(\d+)d(\d+)(\+(\d+))?/);
    if (damageMatch) {
        diceCount = parseInt(damageMatch[1]);
        diceFace = parseInt(damageMatch[2]);
        flatDamage = damageMatch[4] ? parseInt(damageMatch[4]) : 0;
    }

    let critRange = 20;
    let critMult = 2;
    if (item.critical) {
        if (item.critical.includes('/')) {
            critRange = parseInt(item.critical.split('/')[0]) || 20;
            const multStr = item.critical.split('/')[1];
            critMult = parseInt(multStr.replace('x', '')) || 2;
        } else if (item.critical.includes('x')) {
            critMult = parseInt(item.critical.replace('x', '')) || 2;
        }
    }

    // --- PARSING DE PROTEÇÃO (DEFESA) ---
    let defenseValue = 0;
    if (item.defense) {
        defenseValue = parseInt(item.defense.replace('+', '')) || 0;
    }

    // --- APLICAÇÃO DE MODS ---
    item.mods.forEach(modId => {
        const mod = ITEMS.find(i => i.id === modId);
        
        if (mod) {
            // 1. Custo de Categoria
            totalCategoryCost += (CATEGORY_MAP[mod.category] || 0);

            // 2. Efeitos em Armas
            if (modId.includes('calibre')) diceCount += 1; 
            if (modId.includes('cruel')) flatDamage += 2; 
            if (modId.includes('perigosa')) critRange -= 2; 
            if (modId.includes('alongada')) flatDamage += 2; // Alongada v1.2+ dá dano ou alcance
            if (modId.includes('dumdum')) critMult += 1;
            if (modId.includes('lancinante')) diceCount += 1;
            if (modId.includes('predadora')) { critRange -= 2; critMult += 1; }
            if (modId.includes('energetica')) newItem.damageType = 'Energia';

            // 3. Efeitos em Proteções (NOVO)
            if (modId.includes('blindada')) defenseValue += 2;
            if (modId.includes('reforcada')) defenseValue += 1;
            // Maldições de proteção geralmente dão RD ou efeitos passivos, não Defesa direta,
            // mas se houver alguma que dê defesa, adicionamos aqui.
        }
    });

    // --- RECONSTRUÇÃO ---
    newItem.category = REVERSE_CATEGORY_MAP[Math.min(6, totalCategoryCost)] || 'IV++';
    
    // Reconstrói Arma
    if (item.type === 'weapon') {
        const flatStr = flatDamage > 0 ? `+${flatDamage}` : '';
        newItem.damage = `${diceCount}d${diceFace}${flatStr}`;
        newItem.critical = critRange < 20 ? `${critRange}/x${critMult}` : `x${critMult}`;
    }

    // Reconstrói Proteção
    if (item.type === 'armor') {
        newItem.defense = `+${defenseValue}`;
    }

    return newItem;
};