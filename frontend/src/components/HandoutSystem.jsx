import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { doc, updateDoc, onSnapshot } from 'firebase/firestore';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Image as ImageIcon, X } from 'lucide-react';
import { getDoc } from 'firebase/firestore';
import { toast } from 'sonner';

// Component for Host to send handouts
export const HandoutSender = ({ roomId }) => {
  const [showModal, setShowModal] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageTitle, setImageTitle] = useState('');
  
  const handleSendHandout = async () => {
    if (!imageUrl.trim()) {
      toast.error('Digite a URL da imagem');
      return;
    }
    
    try {
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        currentHandout: {
          url: imageUrl,
          title: imageTitle || 'Imagem',
          timestamp: Date.now()
        }
      });
      
      toast.success('Imagem enviada para todos os jogadores!');
      setShowModal(false);
      setImageUrl('');
      setImageTitle('');
    } catch (error) {
      console.error('Error sending handout:', error);
      toast.error('Erro ao enviar imagem');
    }
  };
  
  const handleClearHandout = async () => {
    try {
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        currentHandout: null
      });
      toast.info('Imagem removida');
    } catch (error) {
      console.error('Error clearing handout:', error);
    }
  };
  
  return (
    <>
      <Button
        data-testid="show-handout-button"
        onClick={() => setShowModal(true)}
        className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white"
      >
        <ImageIcon className="w-4 h-4 mr-2" />
        Mostrar Imagem
      </Button>
      
      <Button
        variant="outline"
        onClick={handleClearHandout}
        className="bg-[#1a1a1a] border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
      >
        <X className="w-4 h-4 mr-2" />
        Limpar
      </Button>
      
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a]" data-testid="handout-sender-modal">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Mostrar Imagem para Todos</h3>
            
            <div className="space-y-2">
              <Label className="text-white">{"Título (opcional)"}</Label>
              <Input
                placeholder="Ex: Mapa da mansão"
                value={imageTitle}
                onChange={(e) => setImageTitle(e.target.value)}
                className="bg-[#0f0f0f] border-[#2a2a2a] text-white"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-white">URL da Imagem</Label>
              <Input
                placeholder="https://..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="bg-[#0f0f0f] border-[#2a2a2a] text-white"
              />
            </div>
            
            {imageUrl && (
              <div className="border border-[#2a2a2a] rounded p-2">
                <p className="text-xs text-gray-400 mb-2">Preview:</p>
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-full max-h-64 object-contain rounded"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    toast.error('URL de imagem inválida');
                  }}
                />
              </div>
            )}
            
            <Button
              onClick={handleSendHandout}
              className="w-full bg-[#8b5cf6] hover:bg-[#7c3aed]"
            >
              Enviar para Todos
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

// Component for Players to receive handouts
export const HandoutReceiver = ({ roomId, isHost = false }) => {
  const [handout, setHandout] = useState(null);
  
  useEffect(() => {
    if (!roomId) return;
    
    const roomRef = doc(db, 'rooms', roomId);
    const unsubscribe = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setHandout(data.currentHandout || null);
      }
    });
    
    return unsubscribe;
  }, [roomId]);

  const handleSaveToInvestigation = async () => {
    if (!handout) return;
    
    try {
      const roomRef = doc(db, 'rooms', roomId);
      const roomSnap = await getDoc(roomRef);
      const currentData = roomSnap.data();
      const currentInvestigation = currentData?.investigation || { clues: [] };
      
      await updateDoc(roomRef, {
        'investigation.clues': [
          ...currentInvestigation.clues,
          {
            text: handout.title || 'Imagem importante',
            imageUrl: handout.url,
            id: Date.now(),
            addedAt: new Date().toISOString()
          }
        ]
      });
      
      toast.success('Salvo na Ficha de Investigação!');
    } catch (error) {
      console.error('Error saving to investigation:', error);
      toast.error('Erro ao salvar');
    }
  };
  
  if (!handout) return null;
  
  return (
    <Dialog open={!!handout} onOpenChange={() => setHandout(null)}>
      <DialogContent 
        className="bg-[#0a0a0a]/95 border-[#b91c1c] max-w-4xl"
        data-testid="handout-receiver-modal"
      >
        {/* Close button on top-right */}
        <button
          onClick={() => setHandout(null)}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#1a1a1a] hover:bg-[#2a2a2a] transition-colors z-10"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        <div className="space-y-4 pt-8">
          {handout.title && (
            <h3 className="text-2xl font-bold text-white text-center" style={{ fontFamily: 'EB Garamond, serif' }}>
              {handout.title}
            </h3>
          )}
          
          <div className="relative">
            <img
              src={handout.url}
              alt={handout.title || 'Handout'}
              className="w-full max-h-[70vh] object-contain rounded-lg"
            />
          </div>
          
          <div className="flex gap-2">
            {isHost && (
              <Button
                onClick={handleSaveToInvestigation}
                className="flex-1 bg-[#8b5cf6] hover:bg-[#7c3aed]"
              >
                Salvar na Investigação
              </Button>
            )}
            <Button
              onClick={() => setHandout(null)}
              className="flex-1 bg-[#b91c1c] hover:bg-[#991b1b]"
            >
              Fechar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default { HandoutSender, HandoutReceiver };
