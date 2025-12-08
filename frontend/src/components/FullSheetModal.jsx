import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import CharacterSheet from './CharacterSheet'; // Reusa a ficha oficial (Blindada)
import { Button } from './ui/button';
import { X } from 'lucide-react';

const FullSheetModal = ({ isOpen, onClose, characterId }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-5xl w-[95vw] h-[90vh] p-0 flex flex-col overflow-hidden">
        
        {/* Cabeçalho do Modal */}
        <DialogHeader className="px-4 py-3 border-b border-[#2a2a2a] bg-[#0f0f0f] flex flex-row items-center justify-between sticky top-0 z-10">
          <DialogTitle className="text-xl font-bold text-white font-serif flex items-center gap-2">
            📄 Ficha de Agente
          </DialogTitle>
          {/* Botão de Fechar Manual (caso o padrão não apareça) */}
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose} 
            className="text-gray-400 hover:text-white hover:bg-white/10 h-8 w-8 p-0 rounded-full"
          >
            <X size={18} />
          </Button>
        </DialogHeader>

        {/* Corpo do Modal (Com Scroll) */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#0a0a0a] custom-scrollbar">
          {characterId ? (
            /* AQUI ESTÁ O TRUQUE: 
               Em vez de tentar desenhar a ficha de novo, 
               chamamos o componente CharacterSheet que já consertamos!
               Passamos readOnly={false} para o jogador poder editar (gastar PE, PV, etc)
            */
            <CharacterSheet characterId={characterId} readOnly={false} />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-500 flex-col gap-2">
                <span className="text-4xl">👻</span>
                <p>Nenhuma ficha vinculada.</p>
            </div>
          )}
        </div>

      </DialogContent>
    </Dialog>
  );
};

export default FullSheetModal;