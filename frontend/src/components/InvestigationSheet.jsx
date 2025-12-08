import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { doc, updateDoc, onSnapshot, arrayUnion } from 'firebase/firestore';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Plus, Trash2, Image as ImageIcon, FileText } from 'lucide-react';
import { toast } from 'sonner';

const InvestigationSheet = ({ roomId, isHost }) => {
  const [investigation, setInvestigation] = useState({ clues: [], objectives: [] });
  const [showAddClue, setShowAddClue] = useState(false);
  const [newClue, setNewClue] = useState({ text: '', imageUrl: '' });

  useEffect(() => {
    if (!roomId) return;

    const roomRef = doc(db, 'rooms', roomId);
    const unsubscribe = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setInvestigation(data.investigation || { clues: [], objectives: [] });
      }
    });

    return unsubscribe;
  }, [roomId]);

  const handleAddClue = async () => {
    if (!newClue.text.trim()) {
      toast.error('Digite uma pista');
      return;
    }

    try {
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        'investigation.clues': arrayUnion({
          ...newClue,
          id: Date.now(),
          addedAt: new Date().toISOString()
        })
      });

      setNewClue({ text: '', imageUrl: '' });
      setShowAddClue(false);
      toast.success('Pista adicionada!');
    } catch (error) {
      console.error('Error adding clue:', error);
      toast.error('Erro ao adicionar pista');
    }
  };

  const handleRemoveClue = async (clueId) => {
    try {
      const updatedClues = investigation.clues.filter(c => c.id !== clueId);
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        'investigation.clues': updatedClues
      });
      toast.info('Pista removida');
    } catch (error) {
      console.error('Error removing clue:', error);
    }
  };

  return (
    <Card className="bg-[#1a1a1a]/90 backdrop-blur-md border-[#2a2a2a]">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#facc15]" />
            <h2 className="text-xl font-bold text-white">Ficha de Investigação</h2>
          </div>
          {isHost && (
            <Button
              onClick={() => setShowAddClue(true)}
              className="bg-[#8b5cf6] hover:bg-[#7c3aed]"
              size="sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Pista
            </Button>
          )}
        </div>

        <ScrollArea className="h-64">
          <div className="space-y-3">
            {investigation.clues.length === 0 ? (
              <p className="text-center text-gray-400 py-8">Nenhuma pista encontrada ainda</p>
            ) : (
              investigation.clues.map((clue) => (
                <Card key={clue.id} className="bg-[#0f0f0f] border-[#2a2a2a]">
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      {clue.imageUrl && (
                        <img
                          src={clue.imageUrl}
                          alt="Pista"
                          className="w-16 h-16 object-cover rounded"
                        />
                      )}
                      <div className="flex-1">
                        <p className="text-white text-sm">{clue.text}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(clue.addedAt).toLocaleString('pt-BR')}
                        </p>
                      </div>
                      {isHost && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveClue(clue.id)}
                          className="text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Add Clue Dialog */}
        <Dialog open={showAddClue} onOpenChange={setShowAddClue}>
          <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a]">
            <DialogHeader>
              <DialogTitle className="text-white">Adicionar Pista</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <Textarea
                placeholder="Descreva a pista encontrada..."
                value={newClue.text}
                onChange={(e) => setNewClue({ ...newClue, text: e.target.value })}
                className="bg-[#0f0f0f] border-[#2a2a2a] text-white"
              />
              <Input
                placeholder="URL da imagem (opcional)"
                value={newClue.imageUrl}
                onChange={(e) => setNewClue({ ...newClue, imageUrl: e.target.value })}
                className="bg-[#0f0f0f] border-[#2a2a2a] text-white"
              />
              <Button
                onClick={handleAddClue}
                className="w-full bg-[#8b5cf6] hover:bg-[#7c3aed]"
              >
                Adicionar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

// Function to add handout to investigation
export const addHandoutToInvestigation = async (roomId, imageUrl, title) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    await updateDoc(roomRef, {
      'investigation.clues': arrayUnion({
        text: title || 'Imagem importante',
        imageUrl,
        id: Date.now(),
        addedAt: new Date().toISOString()
      })
    });
    toast.success('Imagem salva na investigação!');
  } catch (error) {
    console.error('Error adding to investigation:', error);
    toast.error('Erro ao salvar');
  }
};

export default InvestigationSheet;
