import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Star, Zap, Plus, Trash2, CheckCircle } from 'lucide-react';
import { CLASS_ABILITIES } from '../data/classAbilities';
import { POWERS } from '../data/powers'; 
import { toast } from 'sonner';
import { useGame } from '../contexts/GameContext';

const ClassAbilitiesTab = ({ character, onUpdate, readOnly = false }) => {
  const { sendChatMessage } = useGame();
  
  const [showAddCustomModal, setShowAddCustomModal] = useState(false);
  const [newAbility, setNewAbility] = useState({ name: '', cost: 0, description: '' });
  const [showPowerSelectModal, setShowPowerSelectModal] = useState(false);

  // --- LÓGICA DE CARREGAMENTO DAS HABILIDADES ---
  // 1. Pega as da Classe (Ex: combatente)
  const classAbilities = (CLASS_ABILITIES[character.classId] || []).filter(
      ability => (character.nex || 5) >= ability.nex
  );

  // 2. Pega as da Trilha (Ex: aniquilador) - Se tiver trilha selecionada
  // Normaliza o nome da trilha para minúsculo para bater com o DB
  const trailKey = character.trail ? character.trail.toLowerCase() : null;
  const trailAbilities = (trailKey && CLASS_ABILITIES[trailKey]) 
      ? CLASS_ABILITIES[trailKey].filter(ability => (character.nex || 5) >= ability.nex)
      : [];

  // Combina as duas listas
  const autoAbilities = [...classAbilities, ...trailAbilities];

  // 3. Poderes de Classe (Escolhidos)
  const characterPowers = character.powers || [];
  const chosenClassPowers = POWERS.filter(p => characterPowers.includes(p.id) && p.class === character.classId);
  const availableClassPowers = POWERS.filter(p => p.class === character.classId && !characterPowers.includes(p.id));

  // 4. Customizadas
  const customAbilities = character.customClassAbilities || [];

  const handleUseAbility = (name, description, cost) => {
    if (readOnly) return;
    const costVal = parseInt(cost) || 0;

    if (character.currentPE < costVal) {
        toast.error("PE Insuficiente!");
        return;
    }

    if (costVal > 0) {
        const newPE = Math.max(0, character.currentPE - costVal);
        onUpdate({ ...character, currentPE: newPE });
    }

    sendChatMessage(
        `⚡ **${character.name}** usou **${name}**!\n` +
        `📝 *${description}*` +
        (costVal > 0 ? `\n(Custo: -${costVal} PE)` : ''),
        'system'
    );
    toast.success(`${name} usada!`);
  };

  const handleAddPower = (powerId) => {
      const updatedPowers = [...characterPowers, powerId];
      onUpdate({ ...character, powers: updatedPowers });
      toast.success("Poder de Classe adquirido!");
      setShowPowerSelectModal(false);
  };

  const handleRemovePower = (powerId) => {
      const updatedPowers = characterPowers.filter(id => id !== powerId);
      onUpdate({ ...character, powers: updatedPowers });
      toast.info("Poder removido.");
  };

  const handleAddCustomAbility = () => {
      if (!newAbility.name.trim()) {
          toast.error("Dê um nome para a habilidade.");
          return;
      }
      const abilityToAdd = { ...newAbility, id: `custom-${Date.now()}`, type: 'custom' };
      const updatedCustomAbilities = [...customAbilities, abilityToAdd];
      onUpdate({ ...character, customClassAbilities: updatedCustomAbilities });
      setNewAbility({ name: '', cost: 0, description: '' });
      setShowAddCustomModal(false);
      toast.success("Habilidade criada!");
  };

  const handleDeleteCustomAbility = (id) => {
      const updated = customAbilities.filter(a => a.id !== id);
      onUpdate({ ...character, customClassAbilities: updated });
  };

  return (
    <div className="space-y-6">
      
      {/* SEÇÃO 1: HABILIDADES FIXAS (CLASSE + TRILHA) */}
      <div className="space-y-2">
          <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-white" />
              <h3 className="text-sm font-bold text-white uppercase">Habilidades (Classe & Trilha)</h3>
          </div>
          
          {autoAbilities.length === 0 && <p className="text-xs text-gray-500 italic">Nenhuma habilidade fixa desbloqueada.</p>}
          
          {autoAbilities.map((ability, idx) => (
            <Card key={`auto-${idx}`} className="bg-[#0f0f0f] border border-[#2a2a2a]">
                <CardContent className="p-3 flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="font-bold text-white text-sm flex items-center gap-2">
                                {ability.name}
                                {ability.type === 'passive' && <span className="text-[9px] bg-[#222] px-1 rounded text-gray-400 border border-[#333]">PASSIVA</span>}
                            </h4>
                            <p className="text-xs text-gray-400 mt-1 leading-relaxed">{ability.description}</p>
                        </div>
                        {(ability.type === 'active' || ability.cost > 0) && !readOnly && (
                            <Button size="sm" onClick={() => handleUseAbility(ability.name, ability.description, ability.cost)} className="h-7 bg-[#eab308]/20 text-[#facc15] hover:bg-[#eab308]/40 border border-[#eab308]/50 text-xs">
                                <Zap size={12} className="mr-1" /> {ability.cost > 0 ? `${ability.cost} PE` : 'Usar'}
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
          ))}
      </div>

      {/* SEÇÃO 2: PODERES DE CLASSE (ESCOLHA) */}
      <div className="space-y-2 border-t border-[#2a2a2a] pt-4">
          <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#eab308]" />
                  <h3 className="text-sm font-bold text-white uppercase">Poderes de Classe</h3>
              </div>
              {!readOnly && (
                  <Button size="sm" variant="ghost" onClick={() => setShowPowerSelectModal(true)} className="h-6 text-xs text-[#eab308] hover:text-white hover:bg-[#eab308]/20">
                      <Plus size={12} className="mr-1"/> Escolher Poder
                  </Button>
              )}
          </div>

          {chosenClassPowers.length === 0 && <p className="text-xs text-gray-500 italic">Nenhum poder de classe escolhido.</p>}

          {chosenClassPowers.map((power) => (
              <Card key={power.id} className="bg-[#0f0f0f] border border-[#eab308]/30">
                  <CardContent className="p-3 flex justify-between items-start">
                      <div>
                          <h4 className="font-bold text-[#facc15] text-sm">{power.name}</h4>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{power.description}</p>
                          {power.prerequisite && <span className="text-[9px] text-red-400 uppercase mt-1 block">Pré-requisito: {power.prerequisite}</span>}
                      </div>
                      {!readOnly && (
                          <Button size="icon" variant="ghost" onClick={() => handleRemovePower(power.id)} className="h-6 w-6 text-red-500 hover:bg-red-900/20">
                              <Trash2 size={12} />
                          </Button>
                      )}
                  </CardContent>
              </Card>
          ))}
      </div>

      {/* SEÇÃO 3: HABILIDADES CUSTOMIZADAS (MANUAL) */}
      <div className="space-y-2 border-t border-[#2a2a2a] pt-4">
          <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                  <Plus className="w-4 h-4 text-blue-400" />
                  <h3 className="text-sm font-bold text-white uppercase">Outras / Customizadas</h3>
              </div>
              {!readOnly && (
                  <Button size="sm" variant="ghost" onClick={() => setShowAddCustomModal(true)} className="h-6 text-xs text-blue-400 hover:text-white hover:bg-blue-900/20">
                      Adicionar Manual
                  </Button>
              )}
          </div>

          {customAbilities.map((ability) => (
              <Card key={ability.id} className="bg-[#0f0f0f] border border-blue-500/30">
                  <CardContent className="p-3 flex justify-between items-start">
                      <div>
                          <h4 className="font-bold text-blue-300 text-sm">{ability.name}</h4>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{ability.description}</p>
                      </div>
                      <div className="flex flex-col gap-1">
                         {!readOnly && (
                            <Button size="sm" onClick={() => handleUseAbility(ability.name, ability.description, ability.cost)} className="h-6 bg-blue-900/30 text-blue-200 border border-blue-500/30 text-[10px]">
                                {ability.cost > 0 ? `${ability.cost} PE` : 'Usar'}
                            </Button>
                         )}
                         {!readOnly && (
                            <Button size="icon" variant="ghost" onClick={() => handleDeleteCustomAbility(ability.id)} className="h-6 w-6 text-red-500 hover:bg-red-900/20 self-end">
                                <Trash2 size={12} />
                            </Button>
                         )}
                      </div>
                  </CardContent>
              </Card>
          ))}
      </div>

      {/* MODAL DE ESCOLHER PODER DE CLASSE */}
      <Dialog open={showPowerSelectModal} onOpenChange={setShowPowerSelectModal}>
          <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-md max-h-[80vh] flex flex-col">
              <DialogHeader>
                  <DialogTitle className="text-white">Escolher Poder de {character.classId ? character.classId.charAt(0).toUpperCase() + character.classId.slice(1) : 'Classe'}</DialogTitle>
              </DialogHeader>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-2 mt-2">
                  {availableClassPowers.length === 0 ? (
                      <p className="text-gray-500 text-center text-sm py-4">Não há mais poderes disponíveis para esta classe.</p>
                  ) : (
                      availableClassPowers.map(power => (
                          <div key={power.id} className="p-3 bg-[#0f0f0f] border border-[#333] rounded hover:border-[#eab308] transition-colors flex justify-between items-center group">
                              <div className="flex-1">
                                  <h4 className="text-white font-bold text-sm">{power.name}</h4>
                                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">{power.description}</p>
                                  {power.prerequisite && <span className="text-[10px] text-red-400 uppercase">{power.prerequisite}</span>}
                              </div>
                              <Button size="sm" onClick={() => handleAddPower(power.id)} className="ml-2 bg-[#eab308] text-black hover:bg-[#ca8a04] text-xs">
                                  Pegar
                              </Button>
                          </div>
                      ))
                  )}
              </div>
          </DialogContent>
      </Dialog>

      {/* MODAL DE CRIAR CUSTOMIZADA */}
      <Dialog open={showAddCustomModal} onOpenChange={setShowAddCustomModal}>
          <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-md">
              <DialogHeader><DialogTitle className="text-white">Nova Habilidade Manual</DialogTitle></DialogHeader>
              <div className="space-y-3 py-2">
                  <div><Label className="text-white text-xs">Nome</Label><Input value={newAbility.name} onChange={e => setNewAbility({...newAbility, name: e.target.value})} className="bg-[#0f0f0f] border-[#333] text-white" /></div>
                  <div><Label className="text-white text-xs">Custo de PE</Label><Input type="number" value={newAbility.cost} onChange={e => setNewAbility({...newAbility, cost: parseInt(e.target.value) || 0})} className="bg-[#0f0f0f] border-[#333] text-white" /></div>
                  <div><Label className="text-white text-xs">Descrição</Label><Textarea value={newAbility.description} onChange={e => setNewAbility({...newAbility, description: e.target.value})} className="bg-[#0f0f0f] border-[#333] text-white h-20" /></div>
                  <Button onClick={handleAddCustomAbility} className="w-full bg-blue-600 text-white hover:bg-blue-700">Salvar</Button>
              </div>
          </DialogContent>
      </Dialog>

    </div>
  );
};

export default ClassAbilitiesTab;