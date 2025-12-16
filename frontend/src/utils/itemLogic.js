import { ITEMS } from '../data/items';

const CATEGORY_MAP = { '0': 0, 'I': 1, 'II': 2, 'III': 3, 'IV': 4 };
const REVERSE_CATEGORY_MAP = { 0: '0', 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'IV+', 6: 'IV++' };

export const calculateItemStats = (item) => {
    // Se não tiver item, retorna nulo para evitar crash
    if (!item) return null;

    let newItem = { ...item };
    
    // --- CORREÇÃO 1: CÁLCULO DE CATEGORIA ---
    // Começa com a categoria base do item
    let baseCategoryVal = CATEGORY_MAP[item.category] || 0;
    
    // Conta quantos mods existem. Regra: Cada mod aumenta a categoria em 1.
    // (Não importa se a maldição é cat II, ela custa +1 espaço de categoria na arma)
    let modsCount = (item.mods || []).length;
    let totalCategoryCost = baseCategoryVal + modsCount;

    // --- CORREÇÃO 2: CÁLCULO DE PESO (SLOTS) ---
    let currentSlots = parseInt(item.slots || 1);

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
    if (item.mods && item.mods.length > 0) {
        item.mods.forEach(modEntry => {
            // Garante que pegamos o dado correto, seja string ID ou objeto
            const modId = typeof modEntry === 'string' ? modEntry : modEntry.id;
            // Busca no "banco de dados" de itens ou usa o objeto que já temos
            const mod = ITEMS.find(i => i.id === modId) || modEntry;
            
            if (mod) {
                // Tratamento seguro de strings para evitar crash
                const modIdLower = (mod.id || '').toLowerCase();
                const modNameLower = (mod.name || '').toLowerCase();

                // 2. Efeitos em Armas
                if (modIdLower.includes('calibre')) diceCount += 1; 
                if (modIdLower.includes('cruel')) flatDamage += 2; 
                if (modIdLower.includes('perigosa')) critRange -= 2; 
                if (modIdLower.includes('alongada')) flatDamage += 2; 
                if (modIdLower.includes('dumdum')) critMult += 1;
                if (modIdLower.includes('lancinante')) diceCount += 1;
                if (modIdLower.includes('predadora')) { critRange -= 2; critMult += 1; }
                if (modIdLower.includes('energetica')) newItem.damageType = 'Energia';

                // 3. Efeitos em Proteções
                if (modIdLower.includes('blindada')) defenseValue += 2;
                if (modIdLower.includes('reforcada')) defenseValue += 1;

                // 4. CORREÇÃO DE PESO (Slots)
                // Modificação "Leve" diminui 1 slot
                if (modNameLower.includes('leve') || modIdLower.includes('leve')) {
                    currentSlots -= 1;
                }
                // Modificação "Pesada" (se houver essa regra caseira ou futura) aumenta 1 slot
                if (modNameLower.includes('pesada') || modIdLower.includes('pesada')) {
                    currentSlots += 1;
                }
            }
        });
    }

    // --- RECONSTRUÇÃO ---
    newItem.category = REVERSE_CATEGORY_MAP[Math.min(6, totalCategoryCost)] || 'IV++';
    
    // Garante que slots não fiquem negativos
    newItem.slots = Math.max(0, currentSlots);
    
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