import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Wrench, Skull, Zap } from 'lucide-react';
import { ITEMS } from '../data/items'; // Agora importa de ITEMS
import { calculateItemStats } from '../utils/itemLogic';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const ItemModificationModal = ({ isOpen, onClose, item, onSave }) => {
  const [selectedMods, setSelectedMods] = useState([]);

  useEffect(() => {
      if (item && item.mods) {
          setSelectedMods(item.mods);
      } else {
          setSelectedMods([]);
      }
  }, [item]);

  if (!item) return null;

  // Filtra listas do banco de dados ITEMS
  const modifications = ITEMS.filter(i => i.id.startsWith('mod_') || i.id.startsWith('mun_'));
  const curses = ITEMS.filter(i => i.id.startsWith('mald_'));

  const handleToggle = (modId) => {
      if (selectedMods.includes(modId)) {
          setSelectedMods(selectedMods.filter(id => id !== modId));
      } else {
          setSelectedMods([...selectedMods, modId]);
      }
  };

  // Preview em tempo real
  const previewItem = calculateItemStats({ ...item, mods: selectedMods });

  const handleConfirm = () => {
      onSave(item.id, selectedMods);
      onClose();
  };

  const ModItem = ({ mod }) => (
    <div key={mod.id} className={`flex items-start gap-3 p-2 rounded border border-transparent transition-colors ${selectedMods.includes(mod.id) ? 'bg-[#facc15]/10 border-[#facc15]/30' : 'hover:bg-white/5 hover:border-[#333]'}`}>
        <input 
            type="checkbox"
            id={mod.id} 
            checked={selectedMods.includes(mod.id)}
            onChange={() => handleToggle(mod.id)}
            className="mt-1 w-4 h-4 accent-[#facc15] cursor-pointer shrink-0"
        />
        <div className="grid gap-1 leading-none">
            <label htmlFor={mod.id} className="text-sm font-medium text-white cursor-pointer select-none">
                {mod.name} <span className="text-xs text-gray-500">(Cat +{mod.category === 'II' ? 2 : 1})</span>
            </label>
            <p className="text-[10px] text-gray-400">{mod.description}</p>
        </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-md h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <Wrench className="text-[#facc15]" /> Oficina: {item.name}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
            {/* PREVIEW DAS MUDANÇAS */}
            <div className="bg-[#0f0f0f] p-3 rounded border border-[#333] shrink-0">
                <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Dano:</span>
                    <span className="text-white font-bold">
                        {item.damage} <span className="text-[#facc15]">&rarr; {previewItem.damage}</span>
                    </span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Crítico:</span>
                    <span className="text-white font-bold">
                        {item.critical} <span className="text-[#facc15]">&rarr; {previewItem.critical}</span>
                    </span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Categoria:</span>
                    <span className="text-white font-bold">
                        {item.category} <span className="text-red-500">&rarr; {previewItem.category}</span>
                    </span>
                </div>
            </div>

            {/* ABAS DE SELEÇÃO */}
            <Tabs defaultValue="mods" className="flex-1 overflow-hidden flex flex-col">
                <TabsList className="grid w-full grid-cols-2 bg-[#0f0f0f]">
                    <TabsTrigger value="mods" className="text-xs"><Wrench size={14} className="mr-2"/> Modificações</TabsTrigger>
                    <TabsTrigger value="curses" className="text-xs"><Skull size={14} className="mr-2"/> Maldições</TabsTrigger>
                </TabsList>
                
                <TabsContent value="mods" className="flex-1 overflow-y-auto custom-scrollbar mt-2 space-y-1 pr-2">
                    {modifications.map(mod => <ModItem key={mod.id} mod={mod} />)}
                </TabsContent>
                
                <TabsContent value="curses" className="flex-1 overflow-y-auto custom-scrollbar mt-2 space-y-1 pr-2">
                     {curses.length > 0 ? curses.map(mod => <ModItem key={mod.id} mod={mod} />) : <p className="text-gray-500 text-xs text-center py-4">Nenhuma maldição disponível.</p>}
                </TabsContent>
            </Tabs>

            <Button onClick={handleConfirm} className="w-full bg-[#facc15] hover:bg-[#eab308] text-black font-bold shrink-0">
                Aplicar Modificações
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ItemModificationModal;