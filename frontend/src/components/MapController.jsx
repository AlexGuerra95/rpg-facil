import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { Image as ImageIcon, Ruler, X, Grid } from 'lucide-react';

const MapController = ({ isOpen, onClose, roomId, currentMap }) => {
  const [mapUrl, setMapUrl] = useState('');
  const [gridSize, setGridSize] = useState(50);
  const [gridColor, setGridColor] = useState('#ffffff');
  const [gridOpacity, setGridOpacity] = useState(0.2);
  const [showGrid, setShowGrid] = useState(true);

  // Carrega configurações atuais quando abre
  useEffect(() => {
    if (isOpen && currentMap) {
      setMapUrl(currentMap.url || '');
      setGridSize(currentMap.gridSize || 50);
      setGridColor(currentMap.gridColor || '#ffffff');
      setGridOpacity(currentMap.gridOpacity || 0.2);
      // Se showGrid não estiver definido (mapas antigos), assume true
      setShowGrid(currentMap.showGrid !== undefined ? currentMap.showGrid : true);
    } else if (isOpen) {
      // Defaults para novo mapa
      setMapUrl('');
      setGridSize(50);
      setGridColor('#ffffff');
      setGridOpacity(0.2);
      setShowGrid(true);
    }
  }, [isOpen, currentMap]);

  const handleSave = async () => {
    try {
      await updateDoc(doc(db, 'rooms', roomId), {
        mapSettings: {
          url: mapUrl,
          gridSize: parseInt(gridSize),
          gridColor,
          gridOpacity,
          showGrid // Salva a preferência
        }
      });
      toast.success("Mapa atualizado na mesa!");
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Erro ao salvar mapa.");
    }
  };

  const handleClearMap = async () => {
      try {
        await updateDoc(doc(db, 'rooms', roomId), {
            mapSettings: null
        });
        setMapUrl('');
        toast.success("Mapa removido.");
        onClose();
      } catch (e) {
          toast.error("Erro ao limpar.");
      }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#b91c1c]" /> Configurar Mapa Tático
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* URL DO MAPA */}
          <div className="space-y-2">
            <Label>URL da Imagem do Mapa</Label>
            <Input 
              placeholder="https://exemplo.com/mapa.jpg" 
              value={mapUrl} 
              onChange={(e) => setMapUrl(e.target.value)} 
              className="bg-[#0f0f0f] border-[#333] text-white"
            />
            <p className="text-[10px] text-gray-500">Cole o link direto da imagem (Imgur, Discord, etc).</p>
          </div>

          <div className="border-t border-[#333] my-2"></div>

          {/* TOGGLE GRID */}
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="showGrid"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="w-4 h-4 accent-[#b91c1c] cursor-pointer rounded bg-[#0f0f0f] border-[#333]"
            />
            <Label htmlFor="showGrid" className="cursor-pointer flex items-center gap-2 select-none">
                <Grid size={16} /> Exibir Grid
            </Label>
          </div>

          {/* OPÇÕES DO GRID (Só aparecem se grid estiver ativado) */}
          {showGrid && (
            <div className="space-y-4 animate-in slide-in-from-top-2 fade-in duration-200">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="flex items-center gap-1"><Ruler size={14}/> Tamanho (px)</Label>
                        <Input 
                            type="number" 
                            value={gridSize} 
                            onChange={(e) => setGridSize(e.target.value)} 
                            className="bg-[#0f0f0f] border-[#333] text-white"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Cor da Linha</Label>
                        <div className="flex gap-2">
                            <input 
                                type="color" 
                                value={gridColor} 
                                onChange={(e) => setGridColor(e.target.value)}
                                className="h-9 w-full bg-transparent cursor-pointer rounded border border-[#333]"
                            />
                        </div>
                    </div>
                </div>
                
                <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                        <Label>Opacidade do Grid</Label>
                        <span className="text-gray-400">{Math.round(gridOpacity * 100)}%</span>
                    </div>
                    <input 
                        type="range" 
                        min="0" max="1" step="0.1" 
                        value={gridOpacity} 
                        onChange={(e) => setGridOpacity(parseFloat(e.target.value))}
                        className="w-full accent-[#b91c1c] h-1 bg-[#333] rounded-lg appearance-none cursor-pointer"
                    />
                </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex justify-between sm:justify-between w-full">
          {currentMap?.url && (
              <Button type="button" variant="ghost" onClick={handleClearMap} className="text-red-500 hover:text-red-400 hover:bg-red-900/20">
                  <X size={16} className="mr-2"/> Remover
              </Button>
          )}
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose} className="border-[#333] text-white hover:bg-[#333]">
                Cancelar
            </Button>
            <Button type="button" onClick={handleSave} className="bg-[#b91c1c] hover:bg-[#991b1b] text-white">
                Salvar Mapa
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MapController;