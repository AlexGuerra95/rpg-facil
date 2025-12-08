import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Zap, Image as ImageIcon, Upload, MoveHorizontal, MoveVertical, ZoomIn, Repeat } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { toast } from 'sonner';
import { compressImage } from '../utils/imageCompressor';

const ELEMENTS = ['Sangue', 'Morte', 'Conhecimento', 'Energia', 'Medo'];

const SpecialPowerModal = ({ isOpen, onClose, players }) => {
  const [selectedPlayerId, setSelectedPlayerId] = useState('');
  const [powerName, setPowerName] = useState('');
  const [element, setElement] = useState('Sangue');
  const [description, setDescription] = useState('');
  const [bonuses, setBonuses] = useState({});
  
  // Transformação
  const [transformImage, setTransformImage] = useState('');
  const [transformX, setTransformX] = useState(50);
  const [transformY, setTransformY] = useState(20);
  const [transformScale, setTransformScale] = useState(1);
  const [showPreview, setShowPreview] = useState(false); // Alterna preview normal/transformado

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file);
      setTransformImage(compressed);
      setShowPreview(true); // Mostra a transformação ao carregar
    } catch (error) { toast.error("Erro na imagem"); }
  };

  const handleGrantPower = async () => {
    if (!selectedPlayerId || !powerName) {
      toast.error("Selecione um jogador e dê um nome ao poder.");
      return;
    }

    try {
      const playerRef = doc(db, 'characters', selectedPlayerId);
      
      const updateData = {
        specialPower: {
            name: powerName,
            element,
            description,
            bonuses,
            isActive: false,
            isLocked: false
        }
      };

      // Só salva a transformação se o mestre tiver definido uma
      if (transformImage) {
          updateData.profilePictureTransform = transformImage;
          updateData.transformPositionX = transformX;
          updateData.transformPositionY = transformY;
          updateData.transformScale = transformScale;
      }

      await updateDoc(playerRef, updateData);
      
      toast.success(`Poder concedido!`);
      onClose();
      setPowerName(''); setDescription(''); setTransformImage('');
    } catch (error) {
      toast.error("Erro ao conceder poder.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#facc15] max-w-2xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <Zap className="text-[#facc15]" /> Conceder Poder Especial
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto pr-2 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* COLUNA ESQUERDA: DADOS */}
                <div className="space-y-4">
                    <div>
                        <Label className="text-white">Agente</Label>
                        <Select value={selectedPlayerId} onValueChange={setSelectedPlayerId}>
                            <SelectTrigger className="bg-[#0f0f0f] text-white border-[#333]"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                            <SelectContent className="bg-[#1a1a1a] border-[#333]">
                                {players.filter(p => !p.isHost && !p.isMonster).map(p => (
                                    <SelectItem key={p.characterId} value={p.characterId} className="text-white">
                                        {p.nickname} ({p.characterName})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div><Label className="text-white">Nome do Poder</Label><Input value={powerName} onChange={e => setPowerName(e.target.value)} className="bg-[#0f0f0f] text-white border-[#333]"/></div>
                    
                    <div>
                        <Label className="text-white">Elemento (Define Efeitos e Som)</Label>
                        <Select value={element} onValueChange={setElement}>
                            <SelectTrigger className="bg-[#0f0f0f] text-white border-[#333]"><SelectValue /></SelectTrigger>
                            <SelectContent className="bg-[#1a1a1a] border-[#333]">{ELEMENTS.map(e => <SelectItem key={e} value={e} className="text-white">{e}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>

                    <div><Label className="text-white">Descrição</Label><Textarea value={description} onChange={e => setDescription(e.target.value)} className="bg-[#0f0f0f] text-white border-[#333] h-20"/></div>
                </div>

                {/* COLUNA DIREITA: TRANSFORMAÇÃO VISUAL */}
                <div className="space-y-4 bg-[#0f0f0f] p-4 rounded border border-[#333]">
                    <div className="flex justify-between items-center">
                        <Label className="text-[#facc15] font-bold">Transformação Visual (Opcional)</Label>
                        <Button size="sm" variant="ghost" onClick={() => setShowPreview(!showPreview)} className="h-6 text-xs text-gray-400">
                            <Repeat size={12} className="mr-1"/> {showPreview ? "Ver Transformação" : "Ver Base"}
                        </Button>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        {/* PREVIEW CIRCULAR */}
                        <div className="w-32 h-32 rounded-full border-4 border-[#facc15] overflow-hidden bg-black relative shadow-lg">
                            {transformImage ? (
                                <img 
                                    src={transformImage} 
                                    className="w-full h-full object-cover"
                                    style={{
                                        objectPosition: `${transformX}% ${transformY}%`,
                                        transform: `scale(${transformScale})`
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-600"><ImageIcon /></div>
                            )}
                        </div>

                        <div className="w-full space-y-2">
                            <div className="relative">
                                <Input id="trans-upload" type="file" className="hidden" onChange={handleImageUpload} />
                                <Button variant="outline" onClick={() => document.getElementById('trans-upload').click()} className="w-full text-xs border-dashed border-gray-500 text-gray-400 hover:text-white hover:border-white">
                                    <Upload size={14} className="mr-2"/> Carregar Imagem
                                </Button>
                            </div>

                            {/* SLIDERS SÓ APARECEM SE TIVER IMAGEM */}
                            {transformImage && (
                                <div className="space-y-1 pt-2 border-t border-[#2a2a2a]">
                                    <div className="flex justify-between text-[10px] text-gray-400"><span>X: {transformX}%</span></div>
                                    <input type="range" min="0" max="100" value={transformX} onChange={e => setTransformX(Number(e.target.value))} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#facc15]" />
                                    
                                    <div className="flex justify-between text-[10px] text-gray-400"><span>Y: {transformY}%</span></div>
                                    <input type="range" min="0" max="100" value={transformY} onChange={e => setTransformY(Number(e.target.value))} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#facc15]" />
                                    
                                    <div className="flex justify-between text-[10px] text-gray-400"><span>Zoom: {transformScale}x</span></div>
                                    <input type="range" min="1" max="3" step="0.1" value={transformScale} onChange={e => setTransformScale(Number(e.target.value))} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#facc15]" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Button onClick={handleGrantPower} className="w-full bg-[#facc15] hover:bg-[#eab308] text-black font-bold h-12 text-lg mt-4">
                CONCEDER PODER
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SpecialPowerModal;