import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Zap, Plus, Trash2, Search, AlertCircle } from 'lucide-react'; // Adicionei AlertCircle
import { POWERS } from '../data/powers';
import { CLASS_ABILITIES } from '../data/classAbilities'; // Importando para verificar duplicatas
import { toast } from 'sonner';
import { getPowerLimit } from '../utils/calculations';

const ELEMENTS = ['Geral', 'Conhecimento', 'Energia', 'Morte', 'Sangue', 'Medo'];
const SPECIALTY_ELEMENTS = ['Conhecimento', 'Energia', 'Morte', 'Sangue'];

const PowersTab = ({ character, onUpdate, readOnly = false }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showElementSelector, setShowElementSelector] = useState(false);
  const [pendingPower, setPendingPower] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterElement, setFilterElement] = useState('Todos');

  const characterPowerIds = character.powers || [];
  
  // --- LÓGICA DE CORREÇÃO DE CONTAGEM ---
  // Cria uma lista com todos os nomes de Habilidades de Trilha para comparar
  const allTrailAbilitiesNames = Object.values(CLASS_ABILITIES).flat().map(a => a.name.toLowerCase());

  // Verifica se um poder é na verdade uma habilidade de trilha
  const isTrailAbility = (powerName) => {
      if (!powerName) return false;
      return allTrailAbilitiesNames.includes(powerName.toLowerCase());
  };

  // Calcula quantos poderes REAIS o jogador tem (excluindo habilidades de trilha que foram adicionadas aqui sem querer)
  const realPowerCount = characterPowerIds.reduce((acc, id) => {
      const power = POWERS.find(p => p.id === id);
      if (power && !isTrailAbility(power.name)) {
          return acc + 1;
      }
      return acc;
  }, 0);

  const powerLimit = getPowerLimit(character.nex || 5);
  const isOverLimit = realPowerCount > powerLimit;

  // ----------------------------------------

  const getElementColor = (element) => {
    if (!element) return 'border-gray-700 text-gray-300';
    const el = element.toLowerCase();
    const colors = {
      sangue: 'border-red-900 text-red-400 bg-red-950/10',
      morte: 'border-zinc-800 text-zinc-400 bg-zinc-950/10',
      conhecimento: 'border-amber-700 text-amber-400 bg-amber-950/10',
      energia: 'border-purple-800 text-purple-400 bg-purple-950/10',
      medo: 'border-white text-white bg-white/5',
      geral: 'border-gray-600 text-gray-300 bg-gray-900/20'
    };
    return colors[el] || 'border-gray-700 text-gray-300';
  };

  const initiateAddPower = (power) => {
    if (characterPowerIds.includes(power.id)) {
        toast.error("Você já possui esse poder.");
        return;
    }

    if (power.id === 'especialista_em_elementos' || 
        power.id === 'ocultista_especialista' || 
        power.name.toLowerCase().includes('especialista em elementos')) {
        setPendingPower(power);
        setShowAddModal(false);
        setTimeout(() => setShowElementSelector(true), 100);
        return;
    }

    confirmAddPower(power.id);
  };

  const confirmAddPower = (powerId, extraData = {}) => {
    const newPowers = [...characterPowerIds, powerId];
    const updatedChar = { ...character, powers: newPowers, ...extraData };
    onUpdate(updatedChar);
    
    toast.success("Poder adquirido!");
    setShowAddModal(false);
    setShowElementSelector(false);
    setPendingPower(null);
  };

  const handleSelectElementSpecialty = (element) => {
      if (!pendingPower) return;
      confirmAddPower(pendingPower.id, { elementalSpecialty: element });
  };

  const handleRemovePower = (powerId) => {
    const newPowers = characterPowerIds.filter(id => id !== powerId);
    let updates = { ...character, powers: newPowers };
    
    const power = POWERS.find(p => p.id === powerId);
    if (power && power.name.toLowerCase().includes('especialista em elementos')) {
        updates.elementalSpecialty = null;
    }

    onUpdate(updates);
    toast.info("Poder removido.");
  };

  const availablePowers = POWERS.filter(p => {
      const hasIt = characterPowerIds.includes(p.id);
      if (hasIt) return false;
      
      // Filtra habilidades de trilha da lista de "Adicionar" para evitar confusão futura
      if (isTrailAbility(p.name)) return false;

      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchTerm.toLowerCase());
      const pElement = p.element ? p.element : 'Geral';
      const matchesElement = filterElement === 'Todos' || pElement.toLowerCase() === filterElement.toLowerCase();
      return matchesSearch && matchesElement;
  });

  return (
    <div className="space-y-4">
      
      {/* Barra de Limite (AGORA CORRETA) */}
      {!readOnly && (
        <div className={`text-xs text-right mb-2 p-2 rounded border ${isOverLimit ? 'bg-red-900/20 border-red-800 text-red-300' : 'bg-green-900/20 border-green-800 text-green-300'}`}>
            <span className="font-bold">Poderes Escolhidos: {realPowerCount} / {powerLimit}</span>
            {isOverLimit && <span className="ml-2">(Limite excedido!)</span>}
        </div>
      )}

      {/* Lista de Poderes */}
      <div className="grid grid-cols-1 gap-3">
        {characterPowerIds.length === 0 ? (
            <div className="text-center py-6 border border-dashed border-[#333] rounded-lg bg-[#0f0f0f]">
                <Zap className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">Nenhum poder selecionado.</p>
            </div>
        ) : (
            characterPowerIds.map(powerId => {
                const power = POWERS.find(p => p.id === powerId);
                if (!power) return null; 

                const styleClass = getElementColor(power.element);
                const isSpecialist = power.name.toLowerCase().includes('especialista em elementos');
                const specialty = isSpecialist ? character.elementalSpecialty : null;
                const isTrail = isTrailAbility(power.name);

                return (
                    <Card key={powerId} className={`bg-[#0a0a0a] border-l-4 ${styleClass} border-y border-r border-[#222]`}>
                        <CardContent className="p-3 flex justify-between items-start">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                    <h4 className={`font-bold text-sm ${styleClass.split(' ')[1]}`}>
                                        {power.name} {specialty && <span className="text-white ml-1">({specialty})</span>}
                                    </h4>
                                    {power.element && <span className="text-[9px] uppercase px-1.5 py-0.5 bg-[#151515] rounded text-gray-500 border border-[#333]">{power.element}</span>}
                                    
                                    {/* ETIQUETA DE HABILIDADE DE TRILHA */}
                                    {isTrail && (
                                        <span className="flex items-center gap-1 text-[9px] uppercase px-2 py-0.5 bg-blue-900/30 text-blue-300 border border-blue-800 rounded animate-pulse">
                                            <AlertCircle size={10} /> Trilha (Grátis)
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed">{power.description}</p>
                                {power.prerequisite && <p className="text-[10px] text-red-400 mt-1 uppercase font-bold">Pré-requisito: {power.prerequisite}</p>}
                            </div>
                            {!readOnly && (
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={() => handleRemovePower(powerId)} 
                                    className="h-6 w-6 text-red-900 hover:text-red-500 hover:bg-red-900/10 shrink-0 ml-2"
                                >
                                    <Trash2 size={14} />
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                );
            })
        )}
      </div>

      {!readOnly && (
          <Button onClick={() => setShowAddModal(true)} className="w-full bg-[#a855f7] hover:bg-[#9333ea] text-white">
              <Plus className="w-4 h-4 mr-2" /> Adicionar Poder
          </Button>
      )}

      {/* MODAIS (MANTIDOS IGUAIS) */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
          <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-2xl h-[80vh] flex flex-col p-0">
              <DialogHeader className="p-4 border-b border-[#2a2a2a]">
                  <DialogTitle className="text-white flex items-center gap-2"><Zap className="text-[#facc15]" /> Lista de Poderes</DialogTitle>
                  <DialogDescription className="text-gray-400">Escolha poderes paranormais ou de classe.</DialogDescription>
              </DialogHeader>

              <div className="p-4 bg-[#0f0f0f] border-b border-[#2a2a2a] space-y-3">
                  <div className="relative">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                      <Input placeholder="Buscar poder..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9 bg-[#151515] border-[#333] text-white text-sm"/>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                      <button onClick={() => setFilterElement('Todos')} className={`px-3 py-1 rounded text-xs border whitespace-nowrap transition-colors ${filterElement === 'Todos' ? 'bg-white text-black border-white' : 'bg-[#151515] text-gray-400 border-[#333] hover:border-gray-500'}`}>Todos</button>
                      {ELEMENTS.map(el => (
                          <button key={el} onClick={() => setFilterElement(el)} className={`px-3 py-1 rounded text-xs border whitespace-nowrap transition-colors ${filterElement === el ? 'bg-[#a855f7] text-white border-[#a855f7]' : 'bg-[#151515] text-gray-400 border-[#333] hover:border-gray-500'}`}>{el}</button>
                      ))}
                  </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar bg-[#111]">
                  {availablePowers.length === 0 ? (<p className="text-gray-500 text-center text-sm py-8">Nenhum poder encontrado.</p>) : (
                      availablePowers.map(power => {
                          const styleClass = getElementColor(power.element);
                          return (
                              <div key={power.id} className={`p-3 rounded border border-[#2a2a2a] bg-[#151515] hover:border-[#a855f7] transition-all group flex justify-between items-center`}>
                                  <div className="flex-1 pr-2">
                                      <div className="flex items-center gap-2 mb-1">
                                          <h4 className={`font-bold text-sm ${styleClass.split(' ')[1]}`}>{power.name}</h4>
                                          {power.element && <span className="text-[9px] uppercase px-1.5 rounded bg-[#0a0a0a] text-gray-500 border border-[#333]">{power.element}</span>}
                                      </div>
                                      <p className="text-xs text-gray-400 line-clamp-2 group-hover:line-clamp-none transition-all">{power.description}</p>
                                      {power.prerequisite && <span className="text-[9px] text-red-400 block mt-1">Req: {power.prerequisite}</span>}
                                  </div>
                                  <Button size="sm" onClick={() => initiateAddPower(power)} className="bg-[#a855f7] hover:bg-[#9333ea] text-white h-7 text-xs">Pegar</Button>
                              </div>
                          );
                      })
                  )}
              </div>
          </DialogContent>
      </Dialog>

      <Dialog open={showElementSelector} onOpenChange={setShowElementSelector}>
          <DialogContent className="bg-[#1a1a1a] border-[#a855f7] max-w-sm">
              <DialogHeader>
                  <DialogTitle className="text-white">Escolha sua Especialidade</DialogTitle>
                  <DialogDescription>Para qual elemento você terá o bônus?</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 gap-2 mt-2">
                  {SPECIALTY_ELEMENTS.map(elem => {
                      const colors = {
                          'Sangue': 'hover:bg-red-900/30 text-red-400 border-red-900',
                          'Morte': 'hover:bg-zinc-900/30 text-zinc-400 border-zinc-800',
                          'Conhecimento': 'hover:bg-amber-900/30 text-amber-400 border-amber-800',
                          'Energia': 'hover:bg-purple-900/30 text-purple-400 border-purple-800',
                      };
                      return (
                          <Button 
                              key={elem} 
                              variant="outline"
                              onClick={() => handleSelectElementSpecialty(elem)}
                              className={`justify-start bg-[#0f0f0f] border-2 ${colors[elem]} h-10`}
                          >
                              {elem}
                          </Button>
                      )
                  })}
              </div>
          </DialogContent>
      </Dialog>

    </div>
  );
};

export default PowersTab;