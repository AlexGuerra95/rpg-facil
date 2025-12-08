import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dices, Box } from 'lucide-react'; // Ícone de dados
import { useGame } from '../contexts/GameContext';
import { toast } from 'sonner';

const DICE_TYPES = [
  { label: 'd4', sides: 4, color: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10' },
  { label: 'd6', sides: 6, color: 'text-red-400 border-red-400/30 bg-red-400/10' },
  { label: 'd8', sides: 8, color: 'text-green-400 border-green-400/30 bg-green-400/10' },
  { label: 'd10', sides: 10, color: 'text-blue-400 border-blue-400/30 bg-blue-400/10' },
  { label: 'd12', sides: 12, color: 'text-purple-400 border-purple-400/30 bg-purple-400/10' },
  { label: 'd20', sides: 20, color: 'text-[#facc15] border-[#facc15]/50 bg-[#facc15]/20 font-bold' },
  { label: 'd100', sides: 100, color: 'text-gray-400 border-gray-400/30 bg-gray-400/10' },
];

const DiceRollerModal = ({ isOpen, onClose }) => {
  const { sendChatMessage } = useGame();
  const [qty, setQty] = useState(1);
  const [modifier, setModifier] = useState(0);

  const handleRoll = (sides) => {
    if (qty < 1) return;

    const rolls = Array.from({ length: qty }, () => Math.floor(Math.random() * sides) + 1);
    const sum = rolls.reduce((a, b) => a + b, 0);
    const total = sum + modifier;

    // Formatação da mensagem para o chat
    const rollsText = rolls.length > 1 ? `[${rolls.join(', ')}]` : `[${rolls[0]}]`;
    const modText = modifier !== 0 ? (modifier > 0 ? `+ ${modifier}` : `- ${Math.abs(modifier)}`) : '';
    
    const message = `🎲 **Rolagem Geral**: ${qty}d${sides}${modText}\n` +
                    `Resultado: ${rollsText} ${modText} = **${total}**`;

    // O tipo 'roll' faz o AudioController tocar o som de dados automaticamente
    sendChatMessage(message, 'roll'); 
    
    toast.success(`Resultado: ${total}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2 font-serif">
            <Box className="text-[#facc15]" /> Bandeja de Dados
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-2">
          
          {/* Controles de Quantidade e Bônus */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-xs text-gray-400 uppercase">Quantidade</Label>
              <Input 
                type="number" 
                min="1" 
                max="20"
                value={qty} 
                onChange={(e) => setQty(parseInt(e.target.value) || 1)} 
                className="bg-[#0f0f0f] border-[#333] text-white text-center font-bold"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-gray-400 uppercase">Bônus / Extra</Label>
              <Input 
                type="number" 
                value={modifier} 
                onChange={(e) => setModifier(parseInt(e.target.value) || 0)} 
                className="bg-[#0f0f0f] border-[#333] text-white text-center font-bold"
                placeholder="+0"
              />
            </div>
          </div>

          {/* Grid de Dados */}
          <div className="grid grid-cols-3 gap-3">
            {DICE_TYPES.map((die) => (
              <button
                key={die.label}
                onClick={() => handleRoll(die.sides)}
                className={`
                  flex flex-col items-center justify-center p-3 rounded-lg border transition-all
                  active:scale-95 hover:brightness-125
                  ${die.color}
                `}
              >
                <Dices size={24} className="mb-1" />
                <span className="text-sm font-bold uppercase">{die.label}</span>
              </button>
            ))}
          </div>

          <p className="text-[10px] text-center text-gray-500">
            Clique no dado para rolar instantaneamente.
          </p>

        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DiceRollerModal;