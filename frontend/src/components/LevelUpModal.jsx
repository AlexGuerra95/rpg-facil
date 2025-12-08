import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Zap, ArrowUp, Brain, Activity, Shield, User } from 'lucide-react';
import { toast } from 'sonner';

const ATTRIBUTES = {
  agi: { label: 'Agilidade', icon: Activity, color: 'text-yellow-400', border: 'border-yellow-400' },
  for: { label: 'Força', icon: Shield, color: 'text-red-400', border: 'border-red-400' },
  int: { label: 'Intelecto', icon: Brain, color: 'text-blue-400', border: 'border-blue-400' },
  pre: { label: 'Presença', icon: User, color: 'text-purple-400', border: 'border-purple-400' },
  vig: { label: 'Vigor', icon: HeartIcon, color: 'text-green-400', border: 'border-green-400' }
};

// Ícone de coração customizado para não quebrar import
function HeartIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}

const LevelUpModal = ({ isOpen, onClose, character, onUpdate }) => {
  const [selectedAttr, setSelectedAttr] = useState(null);

  // Marcos de evolução de atributo no Ordem Paranormal v1.3
  const ATTRIBUTE_MILESTONES = [20, 50, 80, 95];
  
  // Verifica se o NEX ATUAL é um marco
  const isAttributeLevel = character && ATTRIBUTE_MILESTONES.includes(character.nex);

  // Reseta seleção ao abrir
  useEffect(() => {
    if (isOpen) setSelectedAttr(null);
  }, [isOpen]);

  const handleConfirm = () => {
    if (isAttributeLevel) {
        if (!selectedAttr) {
            toast.error("Você precisa escolher um atributo para aumentar!");
            return;
        }

        // Aplica o aumento
        const newAttributes = { 
            ...character.attributes, 
            [selectedAttr]: (character.attributes[selectedAttr] || 0) + 1 
        };

        onUpdate({ ...character, attributes: newAttributes });
        toast.success(`Atributo aumentado! ${ATTRIBUTES[selectedAttr].label} +1`);
    }
    
    onClose();
  };

  if (!character) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-[#1a1a1a] border-[#b91c1c] max-w-md text-center">
        <DialogHeader>
          <DialogTitle className="text-4xl text-[#facc15] font-serif tracking-widest animate-pulse flex flex-col items-center gap-2">
            <Zap size={48} className="text-[#b91c1c]" />
            LEVEL UP!
          </DialogTitle>
          <DialogDescription className="text-gray-300 text-lg">
            Você alcançou <span className="text-white font-bold">{character.nex}% de NEX</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-6">
            {/* SEÇÃO DE AUMENTO DE ATRIBUTO */}
            {isAttributeLevel ? (
                <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-700">
                    <div className="bg-[#0f0f0f] p-4 rounded-lg border border-[#facc15]/50">
                        <h3 className="text-[#facc15] font-bold text-lg mb-1 flex items-center justify-center gap-2">
                            <ArrowUp size={20} /> Aumento de Atributo
                        </h3>
                        <p className="text-sm text-gray-400 mb-4">
                            Seu corpo e mente se adaptam ao Paranormal. Escolha um atributo para aumentar em +1.
                        </p>
                        
                        <div className="grid grid-cols-3 gap-2">
                            {Object.entries(ATTRIBUTES).map(([key, data]) => {
                                const currentValue = character.attributes[key];
                                const isMaxed = currentValue >= 5; // Limite padrão humano
                                const isSelected = selectedAttr === key;

                                return (
                                    <button
                                        key={key}
                                        onClick={() => !isMaxed && setSelectedAttr(key)}
                                        disabled={isMaxed}
                                        className={`
                                            flex flex-col items-center justify-center p-2 rounded border transition-all
                                            ${isSelected ? `bg-white/10 ${data.border} scale-105 shadow-[0_0_10px_rgba(255,255,255,0.3)]` : 'border-[#333] hover:bg-[#222]'}
                                            ${isMaxed ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
                                        `}
                                    >
                                        <data.icon className={`w-6 h-6 mb-1 ${data.color}`} />
                                        <span className="text-[10px] font-bold text-white uppercase">{key}</span>
                                        <span className="text-xs text-gray-400">{currentValue} &rarr; {currentValue + 1}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 italic">*Atributos humanos geralmente não passam de 5.</p>
                </div>
            ) : (
                // SE NÃO FOR NÍVEL DE ATRIBUTO, MOSTRA RESUMO GENÉRICO
                <div className="space-y-2 text-gray-400">
                    <p>Sua exposição ao Outro Lado aumentou.</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-[#0f0f0f] p-2 rounded border border-[#333]">
                            <span className="block text-blue-400 font-bold">Limites</span>
                            PV, PE e Sanidade aumentados.
                        </div>
                        <div className="bg-[#0f0f0f] p-2 rounded border border-[#333]">
                            <span className="block text-purple-400 font-bold">Poderes</span>
                            Verifique se ganhou um novo Poder de Classe!
                        </div>
                    </div>
                </div>
            )}

            <Button 
                onClick={handleConfirm} 
                className={`w-full h-12 font-bold text-lg ${isAttributeLevel ? 'bg-[#facc15] text-black hover:bg-[#eab308]' : 'bg-[#b91c1c] text-white hover:bg-[#991b1b]'}`}
                disabled={isAttributeLevel && !selectedAttr}
            >
                {isAttributeLevel ? 'CONFIRMAR EVOLUÇÃO' : 'CONTINUAR'}
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LevelUpModal;