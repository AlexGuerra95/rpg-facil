import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Plus, Activity } from 'lucide-react';
import { toast } from 'sonner';

// Lista Completa de Condições (Ordem Paranormal v1.3)
export const ALL_CONDITIONS = [
    // Mentais
    { id: 'abalado', name: 'Abalado', color: 'bg-yellow-500', description: '-1 dado em Intelecto e Presença.' },
    { id: 'apavorado', name: 'Apavorado', color: 'bg-red-600', description: '-2 dados em perícias, só pode fugir.' },
    { id: 'confuso', name: 'Confuso', color: 'bg-purple-500', description: 'Comportamento aleatório (d6).' },
    { id: 'fascinado', name: 'Fascinado', color: 'bg-pink-500', description: '-5 Percepção, não pode agir contra o alvo.' },
    { id: 'frustrado', name: 'Frustrado', color: 'bg-orange-400', description: 'Não recupera PE.' },
    { id: 'perturbado', name: 'Perturbado', color: 'bg-purple-700', description: 'Vulnerável a dano mental.' },

    // Físicas
    { id: 'fraco', name: 'Fraco', color: 'bg-orange-500', description: '-1 dado em Força, Agilidade e Vigor.' },
    { id: 'debilitado', name: 'Debilitado', color: 'bg-red-700', description: '-2 dados em Força, Agilidade e Vigor.' },
    { id: 'lento', name: 'Lento', color: 'bg-blue-400', description: 'Metade do deslocamento, não pode correr.' },
    { id: 'imovel', name: 'Imóvel', color: 'bg-gray-500', description: 'Deslocamento 0.' },
    { id: 'paralisado', name: 'Paralisado', color: 'bg-gray-700', description: 'Imóvel, indefeso, não pode agir.' },
    { id: 'fatigado', name: 'Fatigado', color: 'bg-yellow-600', description: 'Não pode correr ou investir.' },
    { id: 'exausto', name: 'Exausto', color: 'bg-red-800', description: 'Lento, -2 testes.' },

    // Combate
    { id: 'agarrado', name: 'Agarrado', color: 'bg-amber-700', description: 'Imóvel, -2 em ataque, desprevenido.' },
    { id: 'caido', name: 'Caído', color: 'bg-stone-600', description: '-5 ataque corpo a corpo, -5 defesa a distância.' },
    { id: 'cego', name: 'Cego', color: 'bg-neutral-900', description: 'Vê nada. Camuflagem total.' },
    { id: 'surdo', name: 'Surdo', color: 'bg-neutral-500', description: '-5 Iniciava e Percepção, falha em testes auditivos.' },
    { id: 'desprevenido', name: 'Desprevenido', color: 'bg-yellow-300 text-black', description: '-5 Reflexos e Defesa.' },
    { id: 'vulneravel', name: 'Vulnerável', color: 'bg-red-400', description: '-5 Defesa.' },
    { id: 'indefeso', name: 'Indefeso', color: 'bg-red-900', description: '-10 Defesa, falha em Reflexos, golpe de misericórdia.' },

    // Saúde
    { id: 'sangrando', name: 'Sangrando', color: 'bg-red-600 animate-pulse', description: '1d6 dano de sangue por rodada (CD 15 para).', isPersistent: true },
    { id: 'enjoado', name: 'Enjoado', color: 'bg-green-600', description: 'Só pode fazer uma ação padrão ou de movimento.' },
    { id: 'machucado', name: 'Machucado', color: 'bg-red-500/50 border-red-500', description: 'Menos da metade dos PV.' },
    { id: 'morrendo', name: 'Morrendo', color: 'bg-black border-red-600 animate-pulse', description: '0 PV. Testes de morte a cada rodada.' },
    { id: 'inconsciente', name: 'Inconsciente', color: 'bg-gray-900', description: 'Indefeso, não age.' },
    { id: 'asfixiado', name: 'Asfixiado', color: 'bg-blue-800', description: 'Não respira. Dano por rodada.' },
    { id: 'em_chamas', name: 'Em Chamas', color: 'bg-orange-600 animate-pulse', description: '1d6 fogo por rodada.' }
];

// OVERLAY PARA TOKENS (Não mexer, usado no TableView)
export const ConditionOverlay = ({ conditions }) => {
    if (!conditions || conditions.length === 0) return null;
    const getColor = (condInput) => {
        const condId = (typeof condInput === 'string' ? condInput : condInput.id).toLowerCase();
        const found = ALL_CONDITIONS.find(c => c.id === condId);
        return found ? found.color : 'bg-gray-500';
    };
    const visibleConditions = conditions.slice(0, 3);
    return (
        <div className="absolute -top-1 -right-1 flex flex-wrap justify-end gap-1 max-w-full pointer-events-none">
            {visibleConditions.map((cond, idx) => (
                 <div key={idx} className={`w-3 h-3 rounded-full border border-black shadow-sm ${getColor(cond)}`} />
            ))}
            {conditions.length > 3 && <div className="w-3 h-3 rounded-full border border-black bg-white flex items-center justify-center text-[8px] font-bold text-black">+</div>}
        </div>
    );
};

const ConditionBadges = ({ character, onUpdate, readOnly = false }) => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // "Hidrata" as condições: transforma strings antigas em objetos completos para não quebrar
  const activeConditions = (character.conditions || []).map(c => {
      if (typeof c === 'string') {
          return ALL_CONDITIONS.find(ac => ac.id === c) || { id: c, name: c, color: 'bg-gray-500', description: '' };
      }
      return c;
  });

  const toggleCondition = (condition) => {
      const exists = activeConditions.find(c => c.id === condition.id);
      let newConditions;
      if (exists) {
          newConditions = activeConditions.filter(c => c.id !== condition.id);
          toast.info(`${condition.name} removido.`);
      } else {
          newConditions = [...activeConditions, condition];
          toast.warning(`${condition.name} aplicado!`);
      }
      onUpdate(newConditions);
  };

  const filteredConditions = ALL_CONDITIONS.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <>
      {/* CONTAINER VISUALMENTE COERENTE */}
      <div className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg p-3 h-full flex flex-col justify-center relative min-h-[80px]">
        <div className="absolute top-2 left-3 flex items-center gap-1">
             <Activity size={12} className="text-gray-500" />
             <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Condições</span>
        </div>

        <div className="flex flex-wrap gap-2 items-center mt-4">
            {activeConditions.length === 0 && readOnly && (
                <span className="text-xs text-gray-600 italic">Normal / Saudável</span>
            )}

            {activeConditions.map((cond, idx) => (
                <Badge 
                    key={`${cond.id}-${idx}`} 
                    className={`${cond.color} text-white border-0 px-2 py-1 flex items-center gap-1 cursor-help hover:brightness-110 transition-all`}
                    title={cond.description}
                >
                    {cond.name}
                    {!readOnly && (
                        <X size={12} className="cursor-pointer text-white/70 hover:text-white" onClick={() => toggleCondition(cond)} />
                    )}
                </Badge>
            ))}
            
            {!readOnly && (
                <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-6 px-2 rounded-full border border-dashed border-gray-600 text-gray-400 hover:text-white hover:border-white hover:bg-white/10 text-xs"
                    onClick={() => setShowModal(true)}
                >
                    <Plus size={12} className="mr-1" /> Adicionar
                </Button>
            )}
        </div>
      </div>

      {/* MODAL DE SELEÇÃO */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-h-[80vh] flex flex-col">
              <DialogHeader>
                  <DialogTitle className="text-white">Condições & Estados</DialogTitle>
              </DialogHeader>
              <input 
                  type="text" 
                  placeholder="Buscar condição..." 
                  className="bg-[#0f0f0f] border border-[#333] text-white p-2 rounded mb-2 text-sm w-full focus:outline-none focus:border-[#b91c1c]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-2 pr-2 custom-scrollbar">
                  {filteredConditions.map(cond => {
                      const isActive = activeConditions.some(c => c.id === cond.id);
                      return (
                          <div 
                              key={cond.id}
                              onClick={() => toggleCondition(cond)}
                              className={`p-2 rounded border cursor-pointer transition-all flex items-center justify-between ${isActive ? 'bg-[#b91c1c]/20 border-[#b91c1c]' : 'bg-[#0f0f0f] border-[#333] hover:border-gray-500'}`}
                          >
                              <div>
                                  <span className={`font-bold text-sm ${isActive ? 'text-white' : 'text-gray-300'}`}>{cond.name}</span>
                                  <p className="text-[10px] text-gray-500 leading-tight mt-1">{cond.description}</p>
                              </div>
                              <div className={`w-3 h-3 rounded-full ${cond.color}`}></div>
                          </div>
                      );
                  })}
              </div>
          </DialogContent>
      </Dialog>
    </>
  );
};

export default ConditionBadges;