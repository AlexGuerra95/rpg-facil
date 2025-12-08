import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Map, Grid as GridIcon, Eye, EyeOff } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { toast } from 'sonner';

const MapController = ({ isOpen, onClose, roomId, currentMap }) => {
  const [mapUrl, setMapUrl] = useState(currentMap?.url || '');
  const [showGrid, setShowGrid] = useState(currentMap?.showGrid ?? true);
  const [gridOpacity, setGridOpacity] = useState(currentMap?.gridOpacity || 0.2);
  const [gridColor, setGridColor] = useState(currentMap?.gridColor || '#ffffff');

  const handleSaveMap = async () => {
    try {
      await updateDoc(doc(db, 'rooms', roomId), {
        mapSettings: {
          url: mapUrl,
          showGrid,
          gridOpacity: parseFloat(gridOpacity),
          gridColor
        }
      });
      toast.success("Mapa atualizado!");
      onClose();
    } catch (error) {
      toast.error("Erro ao atualizar mapa.");
    }
  };

  const handleClearMap = async () => {
      setMapUrl('');
      await updateDoc(doc(db, 'rooms', roomId), {
        mapSettings: { url: '', showGrid: true }
      });
      toast.success("Mapa removido.");
      onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <Map className="text-[#facc15]" /> Configurar Mapa Tático
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* URL do Mapa */}
          <div className="space-y-2">
            <Label className="text-white">Link da Imagem (URL)</Label>
            <Input 
              value={mapUrl} 
              onChange={(e) => setMapUrl(e.target.value)} 
              placeholder="https://i.imgur.com/..."
              className="bg-[#0f0f0f] border-[#333] text-white"
            />
            <p className="text-[10px] text-gray-500">Cole o link direto de uma imagem (Imgur, Discord, Pinterest).</p>
          </div>

          {/* Configurações do Grid */}
          <div className="bg-[#0f0f0f] p-3 rounded border border-[#333] space-y-3">
            <div className="flex justify-between items-center">
                <Label className="text-gray-300 text-xs uppercase flex items-center gap-2">
                    <GridIcon size={14} /> Grade / Grid
                </Label>
                <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => setShowGrid(!showGrid)}
                    className={`h-6 text-xs ${showGrid ? 'text-green-400' : 'text-red-400'}`}
                >
                    {showGrid ? <Eye size={14} className="mr-1"/> : <EyeOff size={14} className="mr-1"/>}
                    {showGrid ? 'Visível' : 'Oculto'}
                </Button>
            </div>

            {showGrid && (
                <>
                    <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-gray-400">
                            <span>Opacidade</span>
                            <span>{Math.round(gridOpacity * 100)}%</span>
                        </div>
                        <input 
                            type="range" 
                            min="0.05" 
                            max="1" 
                            step="0.05" 
                            value={gridOpacity} 
                            onChange={(e) => setGridOpacity(e.target.value)} 
                            className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#facc15]"
                        />
                    </div>
                    <div className="space-y-1">
                        <Label className="text-[10px] text-gray-400">Cor da Linha</Label>
                        <div className="flex gap-2">
                            {['#ffffff', '#000000', '#ef4444', '#facc15'].map(color => (
                                <button 
                                    key={color}
                                    onClick={() => setGridColor(color)}
                                    className={`w-6 h-6 rounded-full border-2 ${gridColor === color ? 'border-white scale-110' : 'border-transparent'}`}
                                    style={{ backgroundColor: color }}
                                />
                            ))}
                        </div>
                    </div>
                </>
            )}
          </div>

          <div className="flex gap-2 mt-4">
             <Button onClick={handleClearMap} variant="outline" className="flex-1 border-red-900 text-red-500 hover:bg-red-900/20">
                Remover Mapa
             </Button>
             <Button onClick={handleSaveMap} className="flex-1 bg-[#facc15] text-black hover:bg-[#eab308]">
                Salvar Alterações
             </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MapController;