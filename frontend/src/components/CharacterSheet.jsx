import React, { useState, useEffect, useRef } from 'react';
import { db } from '../services/firebase';
import { doc, onSnapshot, updateDoc, increment, getDoc } from 'firebase/firestore';
import { Card } from './ui/card';
import { StatControl } from './StatControl'; 
import { 
  Heart, Zap, Brain, Shield, Sword, Book, Backpack, Flame, Lock, Syringe, 
  Crosshair, Star, PlusCircle, Camera, MoveVertical, MoveHorizontal, ZoomIn, BadgeCheck 
} from 'lucide-react';
import { 
  calculateDerivedStats, 
  calculateSkillModifier, 
  SKILL_MAPPING, 
  getRitualLimit, 
  getPowerLimit, 
  getConditionDicePenalty,
  calculateTotalRD,
  getPatentData, 
  PATENTS_DATA
} from '../utils/calculations';
import { SKILLS } from '../data/skills'; 
import { POWER_SOUNDS } from '../data/powerSounds';
import { CLASSES } from '../data/classes';
import { ASSETS } from '../utils/assets'; 
import ConditionBadges from './ConditionBadges';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext'; // Importando Auth
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'; 
import { Button } from './ui/button'; 
import InventoryTab from './InventoryTab';
import RitualsTab from './RitualsTab';
import PowersTab from './PowersTab';
import ClassAbilitiesTab from './ClassAbilitiesTab';
import BuffManager from './BuffManager';
import LevelUpModal from './LevelUpModal';

const VFX_STYLES = `
  @keyframes subtle-breath { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
  .animate-breath { animation: subtle-breath 4s ease-in-out infinite; will-change: transform; }

  @keyframes affinity-pulse { 0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); } 70% { box-shadow: 0 0 0 10px rgba(255, 255, 255, 0); } 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); } }
  .animate-affinity { animation: affinity-pulse 2s infinite; }
`;

const Tabs = ({ children }) => <div className="w-full flex flex-col gap-4">{children}</div>;
const TabList = ({ children }) => <div className="flex overflow-x-auto pb-2 border-b border-[#2a2a2a] gap-2 scrollbar-hide">{children}</div>;
const TabTrigger = ({ active, id, onClick, icon: Icon, label }) => (
  <button onClick={() => onClick(id)} className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-all whitespace-nowrap font-medium text-sm ${active === id ? 'bg-[#b91c1c] text-white shadow-[0_-2px_10px_rgba(185,28,28,0.3)]' : 'bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#2a2a2a]'}`}><Icon size={16} /> {label}</button>
);

const CharacterSheet = ({ characterId, initialData = null, readOnly = false, isGM = false }) => {
  const { sendChatMessage, currentRoom, roomPlayers } = useGame(); // Pegando contexto da sala
  const { user } = useAuth(); // Pegando usuário logado
  
  const [character, setCharacter] = useState(null);
  const [activeTab, setActiveTab] = useState('geral');
  const [currentStats, setCurrentStats] = useState({ pv: 0, pe: 0, san: 0 });
  const [showBuffManager, setShowBuffManager] = useState(false);
  const [showImageAdjust, setShowImageAdjust] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [prevNex, setPrevNex] = useState(null);
  const [showAffinityModal, setShowAffinityModal] = useState(false); 
  
  const powerAudioRef = useRef(null);
  const wasPowerActiveRef = useRef(false);

  // --- CARREGAMENTO INTELIGENTE DE DADOS ---
  useEffect(() => {
    // 1. Se veio dados iniciais (Ex: Monstro ou Preview), usa eles
    if (initialData) {
        setupCharacterData(initialData);
        return;
    }

    if (!characterId) return;

    // 2. Se estamos numa sala, tentamos carregar DA SALA primeiro (Sincronia VTT)
    if (currentRoom?.id) {
        const roomPlayer = roomPlayers.find(p => p.characterId === characterId || p.uid === characterId);
        if (roomPlayer) {
            // Achei o player na sala! Uso esses dados pois são os mais atuais no jogo
            setupCharacterData({ ...roomPlayer, id: characterId });
            // Não dou return aqui porque ainda quero ouvir mudanças do banco se necessário,
            // mas num cenário ideal, ouviríamos apenas a sala.
            // Para simplificar, vamos deixar o onSnapshot abaixo rodar como backup ou para sincronia reversa.
        }
    }

    // 3. Listener do Banco de Dados (Backup e Persistência)
    const charRef = doc(db, 'characters', characterId);
    const unsubscribe = onSnapshot(charRef, (snapshot) => {
      if (snapshot.exists()) {
        const rawData = snapshot.data();
        
        // Se eu já carreguei dados da sala e eles são mais recentes (ex: posição X/Y), 
        // preciso ter cuidado para não sobrescrever com dados velhos do banco.
        // Mas como vamos implementar o "Salvar Duplo", o banco deve estar atualizado.
        
        setupCharacterData({ id: snapshot.id, ...rawData });
      }
    });
    return unsubscribe;
  }, [characterId, initialData, currentRoom?.id, roomPlayers]); // Recarrega se a sala mudar

  // Helper para formatar os dados ao carregar
  const setupCharacterData = (data) => {
      const formatted = { 
            id: data.id, 
            ...data,
            attributes: data.attributes || { agi: 1, for: 1, int: 1, pre: 1, vig: 1 },
            trainedSkills: data.trainedSkills || {},
            inventory: data.inventory || [],
            rituals: data.rituals || [],
            powers: data.powers || [],
            conditions: data.conditions || [],
            buffs: data.buffs || [],
            avatarPositionX: data.avatarPositionX || 50,
            avatarPositionY: data.avatarPositionY || 20,
            avatarScale: data.avatarScale || 1,
            profilePictureTransform: data.profilePictureTransform || '',
            affinity: data.affinity || null,
            patent: data.patent || null 
      };

      if (prevNex !== null && formatted.nex > prevNex) {
          setShowLevelUp(true);
      }
      setPrevNex(formatted.nex);

      setCharacter(formatted);
      const derived = calculateDerivedStats(formatted);
      setCurrentStats({
          pv: formatted.currentPV !== undefined ? formatted.currentPV : derived.pv,
          pe: formatted.currentPE !== undefined ? formatted.currentPE : derived.pe,
          san: formatted.currentSAN !== undefined ? formatted.currentSAN : derived.san
      });
  };

  // Efeito de Áudio do Poder
  useEffect(() => {
    const isActive = character?.specialPower?.isActive;
    const element = character?.specialPower?.element;
    if (isActive && !wasPowerActiveRef.current) {
        const soundSrc = POWER_SOUNDS[element];
        if (soundSrc) {
            if (powerAudioRef.current) powerAudioRef.current.pause();
            const audio = new Audio(soundSrc);
            audio.volume = 0.3; audio.loop = false; 
            audio.play().catch(e => console.log("Audio play failed", e));
            powerAudioRef.current = audio;
            setTimeout(() => { if (powerAudioRef.current === audio) audio.pause(); }, 5000);
        }
    } else if (!isActive && wasPowerActiveRef.current) {
        if (powerAudioRef.current) { powerAudioRef.current.pause(); powerAudioRef.current = null; }
    }
    if (character) wasPowerActiveRef.current = isActive;
    return () => { if (powerAudioRef.current) powerAudioRef.current.pause(); };
  }, [character?.specialPower?.isActive, character?.specialPower?.element]);

  // --- FUNÇÃO CENTRAL DE SALVAMENTO (DUAL SAVE) ---
  const handleDualSave = async (updates) => {
    if ((readOnly && !isGM) || !characterId) return;

    // 1. Atualiza Interface Local (Optimistic UI)
    const updatedChar = { ...character, ...updates };
    setCharacter(updatedChar);

    // Se houver atualização de status, reflete nos estados locais
    if (updates.currentPV !== undefined) setCurrentStats(p => ({ ...p, pv: updates.currentPV }));
    if (updates.currentPE !== undefined) setCurrentStats(p => ({ ...p, pe: updates.currentPE }));
    if (updates.currentSAN !== undefined) setCurrentStats(p => ({ ...p, san: updates.currentSAN }));

    try {
        const promises = [];

        // 2. Atualiza na SALA (Se estiver jogando) - Isso faz o item aparecer na mesa!
        if (currentRoom?.id) {
            // Descobre o UID do alvo na sala
            let targetUid = null;
            
            // Se sou eu mesmo
            if (user?.uid && (character.ownerUid === user.uid || !character.ownerUid)) {
                targetUid = user.uid;
            } 
            // Se sou GM editando alguém
            else if (isGM) {
                const playerInRoom = roomPlayers.find(p => p.characterId === characterId || p.uid === characterId);
                if (playerInRoom) targetUid = playerInRoom.uid;
            }

            if (targetUid) {
                const roomPlayerRef = doc(db, 'rooms', currentRoom.id, 'players', targetUid);
                promises.push(updateDoc(roomPlayerRef, updates));
            }
        }

        // 3. Atualiza no BANCO DE DADOS (Persistência) - A menos que seja um monstro temporário
        if (!initialData) { // Se não for dados iniciais estáticos (monstro do bestiário não salvo)
            const charRef = doc(db, 'characters', characterId);
            promises.push(updateDoc(charRef, updates));
        }

        await Promise.all(promises);

    } catch (error) {
        console.error("Erro ao salvar:", error);
        toast.error("Erro de sincronização.");
    }
  };

  // Handlers Refatorados para usar handleDualSave
  const handleStatChange = (stat, value) => {
    const newValue = typeof value === 'number' ? value : parseInt(value) || 0;
    handleDualSave({ [`current${stat.toUpperCase()}`]: newValue });
  };

  const handleGMBoost = (stat, amount) => {
      // Como increment é função do Firestore, calculamos manual para o Dual Save funcionar bem em ambos
      const key = `current${stat.toUpperCase()}`;
      const currentVal = character[key] || 0;
      handleDualSave({ [key]: currentVal + amount });
      toast.success(`Boost aplicado!`);
  };

  const handleUpdatePatent = (newPatent) => {
      const val = newPatent === "" ? null : newPatent;
      handleDualSave({ patent: val });
      toast.success(val ? `Promovido para ${val}!` : 'Patente redefinida.');
  };

  const saveImageAdjust = () => {
      handleDualSave({
          avatarPositionX: character.avatarPositionX,
          avatarPositionY: character.avatarPositionY,
          avatarScale: character.avatarScale
      });
      setShowImageAdjust(false);
      toast.success("Foto ajustada!");
  };

  const handleFullUpdate = (updatedCharacter) => {
      // Recebe o objeto inteiro, extrai o que mudou e salva
      // Como InventoryTab e outros componentes podem retornar o objeto todo,
      // passamos tudo para o DualSave (ele faz o merge com ...updates)
      const { id, ...dataToSave } = updatedCharacter;
      handleDualSave(dataToSave);
  };

  const handleConditionsUpdate = (newConditionsList) => {
      const conditions = Array.isArray(newConditionsList) ? newConditionsList : (newConditionsList.conditions || []);
      handleDualSave({ conditions });
  };

  const handleUpdateBuffs = (newBuffs) => {
    const getPvBonus = (list) => list.filter(b => b.stat === 'pv_max').reduce((acc, b) => acc + (parseInt(b.value) || 0), 0);
    const oldPvBonus = getPvBonus(character.buffs || []);
    const newPvBonus = getPvBonus(newBuffs);
    const diff = newPvBonus - oldPvBonus;

    let updates = { buffs: newBuffs };
    if (diff !== 0) {
        updates.currentPV = Math.max(0, (character.currentPV || 0) + diff);
    }
    handleDualSave(updates);
  };

  const togglePower = () => {
    if (character.specialPower?.isLocked && !isGM) { toast.error("Este poder está bloqueado pelo Mestre."); return; }
    if ((readOnly && !isGM) || !characterId || !character.specialPower) return;
    
    const newState = !character.specialPower.isActive;
    handleDualSave({ 'specialPower.isActive': newState });
    
    if (newState) sendChatMessage(`⚡ **${character.name}** despertou: **${character.specialPower.name}**!`, 'system');
    toast(newState ? "PODER ATIVADO!" : "Poder desativado", { icon: newState ? '🔥' : 'zzz', style: { backgroundColor: newState ? '#b91c1c' : '#333', color: 'white' } });
  };

  const handleSelectAffinity = (element) => {
      handleDualSave({ affinity: element });
      setShowAffinityModal(false);
      toast.success(`Afinidade com ${element} despertada!`);
      sendChatMessage(`🌀 **${character.name}** transcendeu seus limites e despertou afinidade com **${element.toUpperCase()}**!`, 'system');
  };

  // --- LÓGICA DE ROLAGEM E COMBATE (MANTIDA IGUAL) ---
  const handleWeaponAttack = (weapon) => {
      const isRanged = weapon.type === 'weapon' && (weapon.range && weapon.range !== 'Curto');
      const isFirearm = weapon.damageType === 'Balístico' || isRanged;
      const skillName = isFirearm ? 'pontaria' : 'luta';
      
      const skillObj = Object.values(SKILLS).find(s => s.name.toLowerCase() === skillName);
      const skillId = skillObj ? skillObj.id : skillName;
      const skillAttr = SKILL_MAPPING[skillId] || (isFirearm ? 'agi' : 'for');
      
      const result = calculateSkillModifier(
          skillId, 
          derivedStats.finalAttributes, 
          character.trainedSkills, 
          character.powers, 
          character.buffs, 
          character.conditions,
          character.inventory 
      );
      
      let penalty = getConditionDicePenalty ? getConditionDicePenalty(skillAttr, character.conditions) : 0;
      if (derivedStats.isOverloaded && ['for', 'agi', 'vig'].includes(skillAttr)) {
          penalty += 2;
      }

      const finalDiceCount = Math.max(0, result.dice - penalty);
      let rolls = [], d20Result = 0;
      let penaltyMsg = penalty > 0 ? ` (Penalidade: -${penalty}d)` : "";

      if (finalDiceCount <= 0) {
          rolls = Array.from({ length: 2 }, () => Math.floor(Math.random() * 20) + 1);
          d20Result = Math.min(...rolls);
          penaltyMsg += " (Inapto)";
      } else {
          rolls = Array.from({ length: finalDiceCount }, () => Math.floor(Math.random() * 20) + 1);
          d20Result = Math.max(...rolls);
      }

      let weaponBonus = 0;
      const weaponNameLower = weapon.name.toLowerCase();
      if (weaponNameLower.includes('certeira') || weaponNameLower.includes('alongada')) weaponBonus += 2;
      if (weapon.mods && (weapon.mods.includes('mod_certeira') || weapon.mods.includes('mod_alongada'))) weaponBonus += 2;

      const totalHit = d20Result + result.bonus + weaponBonus;

      let critRange = 20;
      let critMult = 2;
      if (weapon.critical) {
          if (weapon.critical.includes('/')) {
              critRange = parseInt(weapon.critical.split('/')[0]) || 20;
              critMult = parseInt(weapon.critical.split('/')[1].replace('x','')) || 2;
          } else if (weapon.critical.includes('x')) {
              critMult = parseInt(weapon.critical.replace('x', '')) || 2;
          }
      }
      const isCrit = d20Result >= critRange;
      
      const hitMsg = `🎲 **${character.name}** atacou com **${weapon.name}**!\n` +
                      `Teste (${skillName}): [${rolls.join(', ')}]${penaltyMsg} + ${result.bonus}` + 
                      (weaponBonus > 0 ? ` + ${weaponBonus} (Arma)` : '') + 
                      ` = **${totalHit}**` +
                      (isCrit ? ` 💥 **CRÍTICO!**` : ``);
      
      const damageMsg = `\n🗡️ Dano Base: **${weapon.damage}**` + (isCrit ? ` (Crítico: ${critMult}x)` : ``) + `\nTipo: ${weapon.damageType || 'Físico'}`;

      sendChatMessage(hitMsg + damageMsg);
      if (isCrit) playSound(POWER_SOUNDS.Energia, 0.5);
      else playSound(POWER_SOUNDS.Sangue, 0.3);
  };

  const playSound = (url, vol) => { try { const a = new Audio(url); a.volume = vol; a.play(); } catch(e){} };

  const getVFXClass = () => {
    if (character?.specialPower?.isActive) {
        const el = character.specialPower.element.toLowerCase();
        return `vfx-${el}`; 
    }
    return 'border-[#2a2a2a] bg-[#1a1a1a]/80'; 
  };

  const getTextVFXClass = () => {
    if (character?.specialPower?.isActive) {
        const el = character.specialPower.element.toLowerCase();
        return `text-vfx-${el}`; 
    }
    return 'text-gray-400'; 
  };

  if (!character) return <div className="p-8 text-center text-gray-500">Carregando...</div>;

  const isPowerActive = character.specialPower?.isActive;
  const isLocked = character.specialPower?.isLocked;
  const vfxClass = getVFXClass();
  const textVfxClass = getTextVFXClass();

  const finalAttributes = { ...character.attributes };
  if (isPowerActive && character.specialPower.bonuses) {
      Object.keys(finalAttributes).forEach(attr => { finalAttributes[attr] += (character.specialPower.bonuses[attr] || 0); });
  }

  const isMonster = !!initialData;
  const derivedStats = isMonster ? { pv: character.stats.pv, pe: 0, san: 0, defense: character.stats.defense, maxLoad: 99, finalAttributes: character.attributes, isOverloaded: false } 
                                 : calculateDerivedStats(character); 
  
  const currentRD = calculateTotalRD ? calculateTotalRD(character) : {};

  const patentData = getPatentData ? getPatentData(character) : { name: 'Recruta', credit: 'Baixo', limits: {} };

  const rollDice = (label, attributeValue, bonus = 0, attributeName = null) => {
    const attr = attributeName || label.toLowerCase();
    let penalty = getConditionDicePenalty ? getConditionDicePenalty(attr, character.conditions) : 0;
    if (derivedStats.isOverloaded && ['for', 'agi', 'vig'].includes(attr)) penalty += 2;

    const finalDiceCount = Math.max(0, attributeValue - penalty);
    
    let rolls = [], resultValue = 0, messageDetails = "";
    let penaltyText = penalty > 0 ? ` (Penalidade: -${penalty}d)` : "";

    if (finalDiceCount <= 0) {
        rolls = Array.from({ length: 2 }, () => Math.floor(Math.random() * 20) + 1);
        resultValue = Math.min(...rolls);
        messageDetails = `[${rolls.join(', ')}] (Menor: ${resultValue}) ${penaltyText} (Inapto)`;
    } else {
        rolls = Array.from({ length: finalDiceCount }, () => Math.floor(Math.random() * 20) + 1);
        resultValue = Math.max(...rolls);
        messageDetails = `[${rolls.join(', ')}] (Maior: ${resultValue}) ${penaltyText}`;
    }
    const total = resultValue + bonus;
    sendChatMessage(`🎲 **${character.name}** rolou **${label}**:\n${messageDetails} ${bonus > 0 ? `+ ${bonus}` : ''} = **${total}**`);
    toast.success(`Rolagem enviada: ${total}`);
  };

  const getSkillBadgeColor = (degree) => {
      if (degree === 'Expert') return 'bg-red-900/50 text-red-200 border-red-800';
      if (degree === 'Veterano') return 'bg-orange-900/50 text-orange-200 border-orange-800';
      if (degree === 'Treinado') return 'bg-yellow-900/50 text-yellow-200 border-yellow-800';
      return '';
  };

  const getSkillLimit = () => {
      const int = derivedStats.finalAttributes.int || 1;
      let base = 0;
      if (character.classId === 'combatente') base = 1 + int; 
      if (character.classId === 'especialista') base = 7 + int;
      if (character.classId === 'ocultista') base = 3 + int;
      return Math.max(1, base) + 2; 
  };
  const currentSkillsCount = Object.keys(character.trainedSkills || {}).length;
  const ritualLimit = getRitualLimit(character);
  const powerLimit = getPowerLimit(character.nex);

  const weapons = isMonster ? (character.attacks || []).map(atk => ({ name: atk.name, damage: atk.damage, critical: '-', range: '-', type: 'Ataque' })) : character.inventory?.filter(i => i.type === 'weapon') || [];
  const armors = !isMonster ? character.inventory?.filter(i => i.type === 'armor') || [] : [];
  const rituals = character.rituals || [];
  
  const currentImage = (isPowerActive && character.profilePictureTransform) ? character.profilePictureTransform : character.profilePicture;

  return (
    <div className="space-y-6 pb-24 md:pb-6">
      <style>{VFX_STYLES}</style>

      {isGM && !isMonster && (
          <div className="bg-red-950/30 border border-red-900/50 p-3 rounded-lg flex flex-col gap-2 mb-4 animate-in slide-in-from-top-2">
              <div className="flex items-center gap-2 text-red-200 text-xs font-bold uppercase tracking-wider border-b border-red-900/30 pb-1">
                  <Syringe size={14} /> Painel do Mestre (Buff/Nerf)
              </div>
              <div className="flex items-center justify-between bg-red-900/20 p-2 rounded border border-red-900/30 mb-2">
                  <div className="flex items-center gap-2 text-red-200">
                      <BadgeCheck size={16} />
                      <span className="text-xs font-bold">Patente:</span>
                  </div>
                  <select 
                      value={character.patent || ""} 
                      onChange={(e) => handleUpdatePatent(e.target.value)}
                      className="bg-[#0f0f0f] text-white text-xs border border-red-900/50 rounded px-2 py-1 outline-none focus:border-red-500"
                  >
                      <option value="">Automático (NEX)</option>
                      {PATENTS_DATA && Object.keys(PATENTS_DATA).map(pat => (
                          <option key={pat} value={pat}>{pat}</option>
                      ))}
                  </select>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                  <div className="flex gap-1 items-center"><span className="text-xs text-red-400 font-mono w-6">PV</span><button onClick={() => handleGMBoost('pv', 5)} className="bg-red-900/50 hover:bg-red-800 px-2 rounded text-xs text-white">+5</button><button onClick={() => handleGMBoost('pv', 10)} className="bg-red-900/50 hover:bg-red-800 px-2 rounded text-xs text-white">+10</button></div>
                  <div className="flex gap-1 items-center"><span className="text-xs text-yellow-400 font-mono w-6">PE</span><button onClick={() => handleGMBoost('pe', 2)} className="bg-yellow-900/50 hover:bg-yellow-800 px-2 rounded text-xs text-white">+2</button><button onClick={() => handleGMBoost('pe', 5)} className="bg-yellow-900/50 hover:bg-yellow-800 px-2 rounded text-xs text-white">+5</button></div>
                  <div className="flex gap-1 items-center"><span className="text-xs text-blue-400 font-mono w-6">SAN</span><button onClick={() => handleGMBoost('san', 2)} className="bg-blue-900/50 hover:bg-blue-800 px-2 rounded text-xs text-white">+2</button><button onClick={() => handleGMBoost('san', -2)} className="bg-blue-900/50 hover:bg-blue-800 px-2 rounded text-xs text-white">-2</button></div>
              </div>
          </div>
      )}

      <div className={`flex flex-col items-center space-y-4 p-6 rounded-xl relative overflow-hidden transition-all duration-500 ${vfxClass} z-0`}>
        {currentImage && <div className="absolute inset-0 opacity-20 bg-center bg-cover blur-sm -z-10" style={{ backgroundImage: `url(${currentImage})` }}></div>}
        
        <div className="absolute top-4 right-4 z-20 flex gap-2">
            {!isMonster && (
                <button onClick={() => setShowImageAdjust(true)} className="p-2 rounded-full border-2 bg-black/50 text-gray-400 border-gray-600 hover:text-white hover:border-white transition-colors" title="Ajustar Foto">
                    <Camera size={24} />
                </button>
            )}
            {!isMonster && !readOnly && (
                <button onClick={() => setShowBuffManager(true)} className="p-2 rounded-full border-2 bg-black/50 text-[#facc15] border-[#facc15]/50 hover:bg-[#facc15] hover:text-black transition-colors" title="Efeitos Temporários">
                    <Zap size={24} />
                </button>
            )}
            {!isMonster && character.specialPower && character.specialPower.name && (
                <button onClick={togglePower} className={`p-2 rounded-full border-2 transition-all duration-300 ${isPowerActive ? 'bg-white text-black scale-110 shadow-[0_0_20px_white]' : 'bg-black/50 text-gray-500 border-gray-600 hover:text-white hover:border-white'} ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`} title={isLocked ? "Bloqueado pelo Mestre" : (isPowerActive ? "Desativar Poder" : "Ativar Poder")} disabled={readOnly && !isGM}>
                    {isLocked ? <Lock size={24} /> : <Flame size={24} className={isPowerActive ? 'animate-pulse' : ''} />}
                </button>
            )}
        </div>

        <div className={`relative z-10 w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/20 shadow-2xl overflow-hidden bg-[#0a0a0a] ${isPowerActive ? 'animate-pulse' : ''}`}>
            {currentImage ? <img src={currentImage} alt={character.name} className="w-full h-full object-cover animate-breath" style={{ objectPosition: `${character.avatarPositionX || 50}% ${character.avatarPositionY || 20}%`, transform: `scale(${character.avatarScale || 1})` }} /> : <div className="w-full h-full flex items-center justify-center text-gray-600 text-2xl font-serif">{character.name?.charAt(0).toUpperCase()}</div>}
        </div>
        
        <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'EB Garamond, serif', textShadow: '0 2px 10px black' }}>{character.name}</h2>
            {isPowerActive && <p className={`text-sm font-bold uppercase tracking-widest mt-1 drop-shadow-md ${textVfxClass}`}>⚡ {character.specialPower.name} ⚡</p>}
            
            <div className="flex gap-2 text-xs uppercase tracking-wider text-gray-400 justify-center mt-2 items-center flex-wrap">
                {isMonster ? <span className="px-2 py-1 bg-red-900/50 text-red-200 rounded border border-red-900">AMEAÇA VD {character.nex}</span> : 
                <>
                    <span className="px-2 py-1 bg-[#0a0a0a]/80 rounded border border-[#333]">{character.classId}</span>
                    <span className="px-2 py-1 bg-[#0a0a0a]/80 rounded border border-[#333] text-[#b91c1c] font-bold">NEX {character.nex}%</span>
                    
                    <span className="px-2 py-1 bg-[#0a0a0a]/80 rounded border border-[#333] text-[#facc15] font-bold flex items-center gap-1" title="Patente Atual">
                        <BadgeCheck size={12} /> {patentData.name}
                    </span>
                    
                    {character.nex >= 50 && !character.affinity && !readOnly && (
                        <button onClick={() => setShowAffinityModal(true)} className="px-2 py-1 bg-[#facc15] text-black font-bold rounded border border-white animate-affinity hover:scale-105 transition-transform cursor-pointer">
                            DESPERTAR AFINIDADE
                        </button>
                    )}
                    {character.affinity && (
                        <div className="w-8 h-8 rounded-full border border-white/30 bg-black/50 flex items-center justify-center p-1" title={`Afinidade: ${character.affinity}`}>
                            <img src={ASSETS.LOGO[character.affinity.toUpperCase()]} alt={character.affinity} className="w-full h-full object-contain drop-shadow-[0_0_5px_white]" />
                        </div>
                    )}
                </>}
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <StatControl label="Pontos de Vida" value={currentStats.pv} max={derivedStats.pv} onChange={(v) => handleStatChange('pv', v)} color="red" />
        {!isMonster && <StatControl label="Pontos de Esforço" value={currentStats.pe} max={derivedStats.pe} onChange={(v) => handleStatChange('pe', v)} color="yellow" />}
        {!isMonster && <StatControl label="Sanidade" value={currentStats.san} max={derivedStats.san} onChange={(v) => handleStatChange('san', v)} color="blue" />}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="bg-[#0f0f0f] border-[#10b981]/50 flex flex-col items-center justify-center p-2 col-span-1"><Shield className="text-[#10b981] mb-1 h-5 w-5" /><span className="text-2xl font-bold text-white">{derivedStats.defense}</span><span className="text-[10px] text-gray-500 uppercase">Defesa</span></Card>
        <div className="col-span-2"><ConditionBadges character={character} onUpdate={handleConditionsUpdate} readOnly={readOnly && !isGM} /></div>
      </div>

      <Tabs>
        <TabList>
          <TabTrigger id="geral" active={activeTab} onClick={setActiveTab} icon={Brain} label="Geral" />
          {!isMonster && <TabTrigger id="classe" active={activeTab} onClick={setActiveTab} icon={Star} label="Classe" />}
          <TabTrigger id="armas" active={activeTab} onClick={setActiveTab} icon={Sword} label={isMonster ? "Ataques" : "Armas"} />
          {!isMonster && <TabTrigger id="poderes" active={activeTab} onClick={setActiveTab} icon={Zap} label="Poderes" />}
          {!isMonster && <TabTrigger id="protecao" active={activeTab} onClick={setActiveTab} icon={Shield} label="Proteção" />}
          {!isMonster && <TabTrigger id="rituais" active={activeTab} onClick={setActiveTab} icon={Book} label="Rituais" />}
          {!isMonster && <TabTrigger id="inv" active={activeTab} onClick={setActiveTab} icon={Backpack} label="Inventário" />}
        </TabList>

        <div className={`bg-[#1a1a1a] p-4 rounded-b-lg border border-[#2a2a2a] min-h-[300px] transition-all duration-500 ${isPowerActive ? vfxClass.replace('bg-','border-opacity-50 border-') : ''}`}>
          
          {activeTab === 'geral' && (
            <div className="space-y-6">
              <div className="grid grid-cols-5 gap-2">
                {['agi', 'for', 'int', 'pre', 'vig'].map(attr => {
                   const hasBonus = isPowerActive && character.specialPower.bonuses && character.specialPower.bonuses[attr] > 0;
                   const val = derivedStats.finalAttributes ? derivedStats.finalAttributes[attr] : character.attributes[attr];
                   return (
                    <button key={attr} onClick={() => rollDice(attr.toUpperCase(), val, 0, attr)} className={`flex flex-col items-center p-2 bg-[#0f0f0f] border rounded transition-all active:scale-95 ${hasBonus ? 'border-white bg-white/10 shadow-[0_0_15px_white] scale-105' : 'border-[#333] hover:border-white'}`}>
                        <span className="text-[10px] text-gray-500 uppercase mb-1">{attr.toUpperCase()}</span>
                        <span className={`text-xl font-bold ${hasBonus ? 'text-[#facc15]' : 'text-gray-200'}`}>{val}</span>
                    </button>
                   );
                })}
              </div>
              {isMonster ? (<div className="p-4 bg-[#0f0f0f] rounded border border-[#333] text-gray-300 italic">{character.description}</div>) : (
                <>
                  <div className="mb-2 p-2 bg-[#0f0f0f] border border-[#2a2a2a] rounded text-xs text-gray-400 text-center">Perícias: <span className="text-white font-bold">{currentSkillsCount}</span> / {getSkillLimit()}</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">{Object.values(SKILLS).map(skill => {
                        const result = calculateSkillModifier(skill.id, derivedStats.finalAttributes, character.trainedSkills, character.powers, character.buffs, character.conditions, character.inventory);
                        return (<button key={skill.id} onClick={() => rollDice(skill.name, result.dice, result.bonus, skill.attribute)} className="flex justify-between items-center p-3 border border-[#2a2a2a] bg-[#0f0f0f] rounded hover:bg-[#1a1a1a] transition-colors group"><div className="flex flex-col items-start"><span className="text-gray-300 group-hover:text-white font-medium">{skill.name}</span><div className="flex gap-2 mt-0.5"><span className="text-[10px] text-gray-600 uppercase tracking-wider">{skill.attribute}</span>{result.degree && (<span className={`text-[9px] uppercase px-1.5 rounded border ${getSkillBadgeColor(result.degree)}`}>{result.degree}</span>)}</div></div><div className="text-right"><span className={`text-lg font-bold ${result.bonus > 0 ? 'text-[#facc15]' : 'text-gray-600'}`}>{result.bonus > 0 ? `+${result.bonus}` : '+0'}</span></div></button>);
                    })}</div>
                </>
              )}
            </div>
          )}

          {activeTab === 'classe' && !isMonster && (
              <ClassAbilitiesTab character={character} onUpdate={handleFullUpdate} readOnly={readOnly && !isGM} />
          )}

          {activeTab === 'armas' && (
            <div className="space-y-3">
              {weapons.map((item, idx) => (
                <div key={idx} className="bg-[#0f0f0f] p-3 rounded border-l-4 border-l-[#b91c1c] border-y border-r border-[#2a2a2a] flex justify-between items-center">
                  <div>
                      <h4 className="font-bold text-white">{item.name}</h4>
                      <div className="flex gap-3 text-xs text-gray-400 mt-1">
                          <span>{item.type === 'Ataque' ? 'Ataque Natural' : `Cat. ${item.category}`}</span>
                      </div>
                  </div>
                  <button 
                    onClick={() => handleWeaponAttack(item)} 
                    className="flex flex-col items-end bg-[#b91c1c]/10 hover:bg-[#b91c1c]/30 border border-[#b91c1c]/50 px-3 py-1 rounded transition-colors group"
                  >
                    <span className="flex items-center gap-1 text-[#facc15] font-bold text-sm">
                        <Crosshair size={14} /> ATACAR
                    </span>
                    <span className="text-[10px] text-gray-400 group-hover:text-white">
                        {item.damage} {item.critical && `(${item.critical})`}
                    </span>
                  </button>
                </div>
              ))}
              {weapons.length === 0 && <p className="text-center text-gray-500 italic py-4">Nenhuma arma equipada.</p>}
            </div>
          )}

          {activeTab === 'poderes' && !isMonster && (
            <PowersTab character={character} onUpdate={handleFullUpdate} readOnly={readOnly && !isGM} />
          )}

          {activeTab === 'protecao' && (
              <div className="space-y-4">
                  <div className="bg-[#0f0f0f] p-3 rounded border border-[#2a2a2a]">
                      <h4 className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-2">
                          <Shield size={12} /> Resistências a Dano (RD)
                      </h4>
                      <div className="flex flex-wrap gap-2">
                          {Object.entries(currentRD).map(([type, val]) => {
                              if (val <= 0) return null;
                              return (
                                  <span key={type} className="text-xs bg-[#2a2a2a] px-2 py-1 rounded border border-[#333] text-gray-200">
                                      {type}: <span className="font-bold text-white">{val}</span>
                                  </span>
                              );
                          })}
                          {Object.values(currentRD).every(v => v === 0) && <span className="text-xs text-gray-600 italic">Nenhuma resistência ativa.</span>}
                      </div>
                  </div>

                  <div className="space-y-3">
                      {armors.map((item, idx) => (
                          <div key={idx} className={`bg-[#0f0f0f] p-3 rounded border-l-4 ${item.isEquipped ? 'border-l-green-500 bg-green-900/10' : 'border-l-[#10b981]'} border-y border-r border-[#2a2a2a] flex justify-between items-center`}>
                              <div>
                                  <h4 className="font-bold text-white flex gap-2 items-center">
                                      {item.name} {item.isEquipped && <span className="text-[10px] bg-green-900 text-green-200 px-1 rounded">Equipado</span>}
                                  </h4>
                                  <div className="flex gap-3 text-xs text-gray-400 mt-1">{item.description && <span>{item.description}</span>}</div>
                              </div>
                              <div className="text-right">
                                  <span className="block text-lg font-bold text-[#10b981]">{item.defense || '+0'}</span>
                                  <span className="text-[10px] uppercase text-gray-500">Defesa</span>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          )}
          
          {activeTab === 'rituais' && (
             <>
                {character.classId === 'ocultista' && <div className="mb-2 text-xs text-right text-gray-400">Limite de Rituais: <span className="text-white font-bold">{ritualLimit}</span></div>}
                <RitualsTab character={character} onUpdate={handleFullUpdate} readOnly={readOnly && !isGM} />
             </>
          )}
          
          {activeTab === 'inv' && (<InventoryTab character={character} onUpdate={handleFullUpdate} readOnly={readOnly && !isGM} />)}
        </div>
      </Tabs>

      <BuffManager isOpen={showBuffManager} onClose={() => setShowBuffManager(false)} buffs={character.buffs || []} onUpdate={handleUpdateBuffs} />
      
      <LevelUpModal isOpen={showLevelUp} onClose={() => setShowLevelUp(false)} character={character} onUpdate={handleFullUpdate} />

      <Dialog open={showImageAdjust} onOpenChange={setShowImageAdjust}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-sm">
            <DialogHeader><DialogTitle className="text-white">Ajustar Enquadramento</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
                <div><div className="flex justify-between text-xs text-gray-400 mb-1"><span className="flex items-center gap-1"><MoveHorizontal size={12}/> Posição X</span><span>{character.avatarPositionX || 50}%</span></div>
                <input type="range" min="0" max="100" value={character.avatarPositionX || 50} onChange={(e) => setCharacter({...character, avatarPositionX: Number(e.target.value)})} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#b91c1c]" /></div>
                <div><div className="flex justify-between text-xs text-gray-400 mb-1"><span className="flex items-center gap-1"><MoveVertical size={12}/> Posição Y</span><span>{character.avatarPositionY || 20}%</span></div>
                <input type="range" min="0" max="100" value={character.avatarPositionY || 20} onChange={(e) => setCharacter({...character, avatarPositionY: Number(e.target.value)})} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#b91c1c]" /></div>
                <div><div className="flex justify-between text-xs text-gray-400 mb-1"><span className="flex items-center gap-1"><ZoomIn size={12}/> Zoom</span><span>{character.avatarScale || 1}x</span></div>
                <input type="range" min="1" max="3" step="0.1" value={character.avatarScale || 1} onChange={(e) => setCharacter({...character, avatarScale: Number(e.target.value)})} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#b91c1c]" /></div>
                <Button onClick={saveImageAdjust} className="w-full bg-[#b91c1c] text-white mt-2">Salvar Ajuste</Button>
            </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showAffinityModal} onOpenChange={setShowAffinityModal}>
          <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-sm">
              <DialogHeader><DialogTitle className="text-white text-center">Despertar Afinidade</DialogTitle></DialogHeader>
              <div className="grid grid-cols-2 gap-3 mt-2">
                  {['Sangue', 'Morte', 'Conhecimento', 'Energia'].map(element => (
                      <button key={element} onClick={() => handleSelectAffinity(element)} className="flex flex-col items-center justify-center p-3 rounded bg-[#0f0f0f] border border-[#333] hover:border-white transition-all group">
                          <img src={ASSETS.LOGO[element.toUpperCase()]} alt={element} className="w-10 h-10 mb-2 object-contain group-hover:scale-110 transition-transform" />
                          <span className="text-xs text-white uppercase font-bold">{element}</span>
                      </button>
                  ))}
              </div>
          </DialogContent>
      </Dialog>

    </div>
  );
};

export default CharacterSheet;