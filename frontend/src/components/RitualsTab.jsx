import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Plus, Trash2, Sparkles, BookOpen, Zap, Target, ArrowUpCircle, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { RITUALS } from '../data/rituals'; // CORRIGIDO: Importando a constante correta
import { getRitualLimit, calculateRitualDT, getMaxRitualCircle } from '../utils/calculations';
import { useGame } from '../contexts/GameContext';
import { POWER_SOUNDS } from '../data/powerSounds';

const ELEMENTOS = ['Sangue', 'Morte', 'Conhecimento', 'Energia', 'Medo'];
const CIRCULOS = ['1º Círculo', '2º Círculo', '3º Círculo', '4º Círculo'];
const ALCANCES = ['Pessoal', 'Toque', 'Curto (9m)', 'Médio (18m)', 'Longo (36m)', 'Extremo (90m)', 'Ilimitado'];
const EXECUCOES = ['Ação Padrão', 'Ação de Movimento', 'Ação Completa', 'Ação Livre', 'Reação'];
const DURACOES = ['Instantânea', 'Cena', 'Sustentada', 'Permanente', '1 Rodada', 'Personalizado...'];

// Mapeamento de Efeitos Automáticos
const RITUAL_EFFECTS = {
    'Tela de Ruído': { stat: 'pv_max', value: 30, label: 'Tela de Ruído (PV)' },
    'Armadura de Sangue': { stat: 'defense', value: 5, label: 'Armadura de Sangue' },
    'Embaralhar': { stat: 'defense', value: 6, label: 'Embaralhar' },
    'Aprimorar Físico': { stat: 'for', value: 1, label: 'Aprimorar Físico' },
    'Aprimorar Mente': { stat: 'int', value: 1, label: 'Aprimorar Mente' },
    'Fortalecimento Sensorial': { stat: 'skill_percepcao', value: 5, label: 'Sentidos Aguçados' },
    'Ódio Incontrolável': { stat: 'attack_bonus', value: 2, label: 'Ódio (+2 Atq/Dano)' },
};

// Helper para calcular custos das versões
const calculateVersionCosts = (circleValue, baseCost) => {
    // circleValue pode vir como string "1º Círculo" ou número 1. Tratamos ambos.
    let circle = 1;
    if (typeof circleValue === 'string') {
        circle = parseInt(circleValue.charAt(0)) || 1;
    } else {
        circle = circleValue || 1;
    }

    // Custo Base (Normal)
    const normal = baseCost || (circle === 1 ? 1 : circle === 2 ? 3 : circle === 3 ? 6 : 10);

    // Custo Discente (+2, +3, +4...)
    let discente = normal;
    if (circle === 1) discente = 3;
    else if (circle === 2) discente = 6;
    else if (circle === 3) discente = 10;
    else discente = normal + 5;

    // Custo Verdadeiro (+5, +7, +9...)
    let verdadeiro = normal;
    if (circle === 1) verdadeiro = 6;
    else if (circle === 2) verdadeiro = 10;
    else if (circle === 3) verdadeiro = 15;
    else verdadeiro = normal + 10;

    return { normal, discente, verdadeiro };
};

const RitualsTab = ({ character, onUpdate, readOnly = false }) => {
  const { sendChatMessage } = useGame();
  
  const [showAddRitual, setShowAddRitual] = useState(false);
  const [selectedPredefined, setSelectedPredefined] = useState('');
  
  // NOVOS ESTADOS PARA O MODAL DE CONJURAÇÃO
  const [castModalOpen, setCastModalOpen] = useState(false);
  const [ritualToCast, setRitualToCast] = useState(null);

  const [newRitual, setNewRitual] = useState({
    name: '',
    element: 'Sangue',
    circle: '1º Círculo',
    cost: 1,
    range: 'Curto (9m)',
    execution: 'Ação Padrão',
    duration: 'Instantânea',
    customDuration: '',
    description: ''
  });

  const rituals = character.rituals || [];
  const limit = getRitualLimit ? getRitualLimit(character) : 0;
  const isOverLimit = limit > 0 && rituals.length > limit;
  const currentDT = calculateRitualDT ? calculateRitualDT(character) : '?';

  // --- CÁLCULO DE LIMITE DE CÍRCULO ---
  const maxCircle = getMaxRitualCircle ? getMaxRitualCircle(character.nex || 5) : 1;

  // Filtra a lista de rituais do livro para mostrar apenas os permitidos
  // CORREÇÃO: Usando a constante RITUALS importada corretamente
  const allowedRitualsDB = RITUALS.filter(r => {
      // O banco novo usa circle como número (ex: 1), o antigo usava string ("1º Círculo")
      // Vamos garantir que a comparação funcione sempre
      const rCircle = typeof r.circle === 'string' ? parseInt(r.circle.charAt(0)) : r.circle;
      return rCircle <= maxCircle;
  });

  const handleSelectPredefined = (name) => {
      const ritual = RITUALS.find(r => r.name === name);
      if (ritual) {
          // Validação Extra (Segurança)
          const rCircle = typeof ritual.circle === 'string' ? parseInt(ritual.circle.charAt(0)) : ritual.circle;
          
          if (rCircle > maxCircle) {
              toast.error(`NEX insuficiente! Você só domina até o ${maxCircle}º Círculo.`);
              return;
          }

          setNewRitual({
              ...newRitual,
              name: ritual.name,
              element: ritual.element,
              circle: `${ritual.circle}º Círculo`, // Formata para o select
              cost: ritual.cost || (rCircle === 1 ? 1 : rCircle === 2 ? 3 : rCircle === 3 ? 6 : 10),
              range: ritual.range,
              execution: ritual.execution,
              duration: ritual.duration,
              description: ritual.description
          });
      }
      setSelectedPredefined(name);
  };

  const handleAddRitual = () => {
    if (!newRitual.name.trim()) {
      toast.error('Digite o nome do ritual');
      return;
    }
    
    // --- TRAVA DE SEGURANÇA ---
    const rCircle = parseInt(newRitual.circle.charAt(0));
    if (rCircle > maxCircle) {
        toast.error(`Bloqueado! Seu NEX limita você ao ${maxCircle}º Círculo.`);
        return;
    }

    const finalDuration = newRitual.duration === 'Personalizado...' ? newRitual.customDuration : newRitual.duration;
    onUpdate({
      ...character,
      rituals: [...rituals, { ...newRitual, duration: finalDuration, id: `ritual-${Date.now()}` }]
    });
    setNewRitual({ name: '', element: 'Sangue', circle: '1º Círculo', cost: 1, range: 'Curto (9m)', execution: 'Ação Padrão', duration: 'Instantânea', customDuration: '', description: '' });
    setSelectedPredefined('');
    setShowAddRitual(false);
    toast.success('Ritual aprendido!');
  };

  const handleRemoveRitual = (ritualId) => {
    onUpdate({ ...character, rituals: rituals.filter(r => r.id !== ritualId) });
    toast.info('Ritual removido');
  };

  // --- ABRIR MODAL DE CONJURAÇÃO ---
  const openCastModal = (ritual) => {
      setRitualToCast(ritual);
      setCastModalOpen(true);
  };

  // --- EXECUTAR CONJURAÇÃO COM VERSÃO ---
  const confirmCast = (version, cost) => {
      if (!ritualToCast) return;
      const currentPE = character.currentPE || 0;

      if (cost > currentPE) {
          toast.error(`PE Insuficiente! Precisa de ${cost}, tem ${currentPE}.`);
          return;
      }

      // 1. Desconta PE
      let updates = { ...character, currentPE: currentPE - cost };

      // 2. Aplica Buffs (se houver)
      const effect = RITUAL_EFFECTS[ritualToCast.name];
      let effectMsg = "";
      if (effect) {
          const newBuff = { id: Date.now(), name: effect.label, stat: effect.stat, value: effect.value };
          const currentBuffs = character.buffs || [];
          const isActive = currentBuffs.some(b => b.name === effect.label);
          
          if (!isActive) {
              updates.buffs = [...currentBuffs, newBuff];
              effectMsg = `\n✨ **Efeito Ativado:** ${effect.label} (${effect.value > 0 ? '+' : ''}${effect.value})`;
              if (effect.stat === 'pv_max') updates.currentPV = (character.currentPV || 0) + effect.value;
          }
      }
      onUpdate(updates);

      // 3. Som e Chat
      const soundSrc = POWER_SOUNDS[ritualToCast.element];
      if (soundSrc) {
          const audio = new Audio(soundSrc);
          audio.volume = 0.3; audio.play().catch(() => {});
      }

      const versionLabel = version === 'normal' ? '' : `(Versão ${version.charAt(0).toUpperCase() + version.slice(1)})`;
      const msg = `🔮 **${character.name}** conjurou **${ritualToCast.name}** ${versionLabel}!\n` +
                  `🔹 **Elemento:** ${ritualToCast.element} (${ritualToCast.circle})\n` +
                  `⚡ **Custo:** ${cost} PE | 🎯 **DT:** ${currentDT}\n` +
                  `📜 *${ritualToCast.description}*` + effectMsg;
      
      sendChatMessage(msg, 'system');
      toast.success(`${ritualToCast.name} conjurado! (-${cost} PE)`);
      setCastModalOpen(false);
      setRitualToCast(null);
  };

  const getElementColor = (element) => {
    const colors = {
      'Sangue': 'text-[#b91c1c] border-[#b91c1c]/30',
      'Morte': 'text-[#71717a] border-[#71717a]/30',
      'Conhecimento': 'text-[#eab308] border-[#eab308]/30',
      'Energia': 'text-[#a855f7] border-[#a855f7]/30',
      'Medo': 'text-[#ffffff] border-[#ffffff]/30'
    };
    return colors[element] || 'text-gray-400 border-gray-700';
  };

  return (
    <div className="space-y-4" data-testid="rituals-tab">
      
      {/* Header com Contador de Limite e DT */}
      <div className="flex gap-2">
        <Card className={`bg-[#0f0f0f] border flex-1 ${isOverLimit ? 'border-red-800 bg-red-900/10' : 'border-[#8b5cf6]/30'}`}>
            <CardContent className="p-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#8b5cf6]" />
                <span className="text-white text-xs font-bold uppercase">Grimório</span>
            </div>
            {limit > 0 ? (
                <span className={`text-lg font-bold ${isOverLimit ? 'text-red-500' : 'text-[#8b5cf6]'}`}>
                    {rituals.length}<span className="text-xs text-gray-500">/{limit}</span>
                </span>
            ) : <span className="text-xs text-gray-500">-</span>}
            </CardContent>
        </Card>

        <Card className="bg-[#0f0f0f] border border-[#2a2a2a] w-1/3">
            <CardContent className="p-3 flex flex-col items-center justify-center h-full">
                <span className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1"><Target size={10}/> DT Rituais</span>
                <span className="text-xl font-bold text-white">{currentDT}</span>
            </CardContent>
        </Card>
        
        {/* NOVO CARD: MOSTRA O CÍRCULO MÁXIMO */}
        <Card className="bg-[#0f0f0f] border border-[#2a2a2a] w-1/3">
            <CardContent className="p-3 flex flex-col items-center justify-center h-full">
                <span className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1"><Lock size={10}/> Círculo Máx</span>
                <span className="text-xl font-bold text-[#facc15]">{maxCircle}º</span>
            </CardContent>
        </Card>
      </div>

      {!readOnly && (
        <Button onClick={() => setShowAddRitual(true)} className="w-full bg-[#8b5cf6] hover:bg-[#7c3aed] text-white">
          <Plus className="w-4 h-4 mr-2" /> Adicionar Ritual
        </Button>
      )}

      <div className="space-y-3">
        {rituals.length === 0 ? (
          <p className="text-center text-gray-400 py-8">Nenhum ritual conhecido</p>
        ) : (
          rituals.map((ritual) => {
              const style = getElementColor(ritual.element);
              const textColor = style.split(' ')[0];
              const borderColor = style.split(' ')[1];

              return (
                <Card key={ritual.id} className={`bg-[#0f0f0f] border ${borderColor} hover:bg-[#151515] transition-all`}>
                <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <h3 className={`font-bold text-lg ${textColor}`}>{ritual.name}</h3>
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1a1a1a] border border-[#333] text-gray-400">
                                    {ritual.element} • {ritual.circle}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-[11px] mb-3 text-gray-400 bg-[#0a0a0a] p-2 rounded border border-[#222]">
                                <div>Exec: <span className="text-gray-200">{ritual.execution}</span></div>
                                <div>Alcance: <span className="text-gray-200">{ritual.range}</span></div>
                                <div>Dur: <span className="text-gray-200">{ritual.duration}</span></div>
                                <div>Custo: <span className="text-[#3b82f6] font-bold">{ritual.cost} PE</span></div>
                            </div>

                            {ritual.description && (
                            <p className="text-sm text-gray-300 italic border-l-2 border-[#333] pl-2">
                                {ritual.description}
                            </p>
                            )}
                        </div>
                        
                        {!readOnly && (
                            <div className="flex flex-col gap-2 ml-2">
                                <Button 
                                    onClick={() => openCastModal(ritual)}
                                    className={`h-10 w-10 rounded-full ${textColor.replace('text-', 'bg-')}/10 hover:${textColor.replace('text-', 'bg-')}/30 border ${borderColor}`}
                                    title="Conjurar"
                                >
                                    <Sparkles className={`w-5 h-5 ${textColor}`} />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => handleRemoveRitual(ritual.id)} className="h-8 w-8 text-red-900 hover:text-red-500 hover:bg-red-950/20 self-center">
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
                </Card>
              );
          })
        )}
      </div>

      {/* MODAL DE APRENDER RITUAL */}
      <Dialog open={showAddRitual} onOpenChange={setShowAddRitual}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#8b5cf6]" /> Aprender Ritual
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="bg-[#0f0f0f] p-3 rounded border border-[#8b5cf6]/30 mb-4">
                <Label className="text-[#8b5cf6] mb-2 block">Escolher do Livro (Limitado ao {maxCircle}º Círculo)</Label>
                <Select value={selectedPredefined} onValueChange={handleSelectPredefined}>
                    <SelectTrigger className="bg-[#1a1a1a] text-white border-[#333]"><SelectValue placeholder="Selecione um ritual..." /></SelectTrigger>
                    <SelectContent className="bg-[#1a1a1a] border-[#333] max-h-60">
                        {allowedRitualsDB.map(r => (
                            <SelectItem key={r.name} value={r.name} className="text-white">
                                {r.name} ({r.element} - {r.circle}º)
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-2">
                    <Label className="text-white">Nome</Label>
                    <Input value={newRitual.name} onChange={(e) => setNewRitual({ ...newRitual, name: e.target.value })} className="bg-[#0f0f0f] border-[#2a2a2a] text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Custo (PE)</Label>
                    <Input type="number" value={newRitual.cost} onChange={(e) => setNewRitual({ ...newRitual, cost: parseInt(e.target.value) || 0 })} className="bg-[#0f0f0f] border-[#2a2a2a] text-white" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white">Elemento</Label>
                <Select value={newRitual.element} onValueChange={(val) => setNewRitual({ ...newRitual, element: val })}>
                  <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">{ELEMENTOS.map(elem => (<SelectItem key={elem} value={elem} className="text-white">{elem}</SelectItem>))}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-white">Círculo</Label>
                <Select value={newRitual.circle} onValueChange={(val) => setNewRitual({ ...newRitual, circle: val })}>
                  <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                      {CIRCULOS.map((circ, idx) => (
                          <SelectItem key={circ} value={circ} disabled={idx + 1 > maxCircle} className="text-white">
                              {circ} {idx + 1 > maxCircle ? '(Bloqueado)' : ''}
                          </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white">Alcance</Label>
                <Select value={newRitual.range} onValueChange={(val) => setNewRitual({ ...newRitual, range: val })}>
                  <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">{ALCANCES.map(opt => (<SelectItem key={opt} value={opt} className="text-white">{opt}</SelectItem>))}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-white">Execução</Label>
                <Select value={newRitual.execution} onValueChange={(val) => setNewRitual({ ...newRitual, execution: val })}>
                  <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">{EXECUCOES.map(opt => (<SelectItem key={opt} value={opt} className="text-white">{opt}</SelectItem>))}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
                <Label className="text-white">Duração</Label>
                <div className="flex gap-2">
                    <div className="w-1/2">
                        <Select value={newRitual.duration} onValueChange={(val) => setNewRitual({ ...newRitual, duration: val })}>
                        <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">{DURACOES.map(opt => (<SelectItem key={opt} value={opt} className="text-white">{opt}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                    {newRitual.duration === 'Personalizado...' && (
                        <Input placeholder="Ex: 1d6 horas" value={newRitual.customDuration} onChange={(e) => setNewRitual({...newRitual, customDuration: e.target.value})} className="bg-[#0f0f0f] border-[#2a2a2a] text-white w-1/2" />
                    )}
                </div>
            </div>
            <div className="space-y-2">
              <Label className="text-white">Descrição / Efeito</Label>
              <Textarea placeholder="Descreva o efeito do ritual..." value={newRitual.description} onChange={(e) => setNewRitual({ ...newRitual, description: e.target.value })} className="bg-[#0f0f0f] border-[#2a2a2a] text-white min-h-[100px]" />
            </div>
            <Button onClick={handleAddRitual} className="w-full bg-[#8b5cf6] hover:bg-[#7c3aed] text-white">Adicionar Ritual</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* MODAL DE CONJURAÇÃO */}
      <Dialog open={castModalOpen} onOpenChange={setCastModalOpen}>
         <DialogContent className="bg-[#1a1a1a] border-[#8b5cf6] max-w-sm">
             <DialogHeader>
                 <DialogTitle className="text-white flex items-center gap-2">
                     <Sparkles className="text-[#8b5cf6]" /> Conjurar {ritualToCast?.name}
                 </DialogTitle>
                 <DialogDescription>Escolha a versão do ritual:</DialogDescription>
             </DialogHeader>
             
             {ritualToCast && (
                 <div className="flex flex-col gap-3 mt-2">
                     {(() => {
                         const costs = calculateVersionCosts(ritualToCast.circle, ritualToCast.cost);
                         const currentPE = character.currentPE || 0;
                         return (
                             <>
                                 <Button onClick={() => confirmCast('normal', costs.normal)} disabled={currentPE < costs.normal} className="w-full justify-between bg-[#0f0f0f] hover:bg-[#151515] border border-[#333] h-auto py-3"><span className="text-white">Normal</span><span className="font-bold text-[#3b82f6]">{costs.normal} PE</span></Button>
                                 <Button onClick={() => confirmCast('discente', costs.discente)} disabled={currentPE < costs.discente} className="w-full justify-between bg-[#0f0f0f] hover:bg-[#151515] border border-[#8b5cf6]/50 h-auto py-3"><span className="flex items-center gap-2 text-[#8b5cf6] font-bold"><ArrowUpCircle size={16}/> Discente</span><span className="font-bold text-[#3b82f6]">{costs.discente} PE</span></Button>
                                 <Button onClick={() => confirmCast('verdadeiro', costs.verdadeiro)} disabled={currentPE < costs.verdadeiro} className="w-full justify-between bg-[#0f0f0f] hover:bg-[#151515] border border-[#facc15]/50 h-auto py-3"><span className="flex items-center gap-2 text-[#facc15] font-bold"><Zap size={16}/> Verdadeiro</span><span className="font-bold text-[#3b82f6]">{costs.verdadeiro} PE</span></Button>
                                 <p className="text-[10px] text-gray-500 text-center mt-2">Seu PE Atual: <span className={currentPE < costs.normal ? 'text-red-500' : 'text-white'}>{currentPE}</span></p>
                             </>
                         );
                     })()}
                 </div>
             )}
         </DialogContent>
      </Dialog>
    </div>
  );
};

export default RitualsTab;