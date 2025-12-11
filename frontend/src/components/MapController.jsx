import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebase';
import { collection, query, where, getDocs, addDoc, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Plus, Users, Ghost, Trash2, Move, X } from 'lucide-react';
import { toast } from 'sonner';

const GRID_SIZE = 50; // Tamanho do quadrado em pixels

const MapController = ({ roomId }) => {
  const { isGM } = useGame();
  const { currentUser } = useAuth();
  
  const [tokens, setTokens] = useState([]);
  const [myCharacters, setMyCharacters] = useState([]);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedTokenId, setSelectedTokenId] = useState(null);
  
  // Estado para Novo NPC
  const [newNpc, setNewNpc] = useState({ name: '', image: '', size: 1 });

  // 1. Carregar Tokens do Mapa (Realtime)
  useEffect(() => {
    if (!roomId) return;
    const tokensRef = collection(db, 'rooms', roomId, 'map_tokens');
    const unsubscribe = onSnapshot(tokensRef, (snapshot) => {
      const tokensData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTokens(tokensData);
    });
    return unsubscribe;
  }, [roomId]);

  // 2. Buscar Personagens do Usuário (Para adicionar)
  useEffect(() => {
    const fetchMyChars = async () => {
      if (!currentUser) return;
      try {
        const q = query(collection(db, 'characters'), where('userId', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        const chars = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMyCharacters(chars);
      } catch (error) {
        console.error("Erro ao buscar personagens:", error);
      }
    };
    if (showAddModal) fetchMyChars();
  }, [currentUser, showAddModal]);

  // --- FUNÇÕES DE AÇÃO ---

  const handleAddToken = async (data, type) => {
    try {
      const tokenData = {
        name: data.name,
        image: data.profilePicture || data.image || 'https://via.placeholder.com/150',
        x: 0, // Começa no canto superior
        y: 0,
        size: data.size || 1, // 1x1, 2x2, etc
        type: type, // 'pc' ou 'npc'
        characterId: data.id || null, // Link com a ficha se houver
        maxHP: data.stats?.pv || 10,
        currentHP: data.currentPV || data.stats?.pv || 10,
      };

      await addDoc(collection(db, 'rooms', roomId, 'map_tokens'), tokenData);
      toast.success(`${data.name} adicionado ao mapa!`);
      setShowAddModal(false);
    } catch (error) {
      toast.error("Erro ao adicionar token.");
    }
  };

  const handleMoveToken = async (id, x, y) => {
    // Apenas GM ou dono pode mover (aqui simplificado para todos ou GM)
    // Para simplificar a UX de arrastar, atualizamos o local no banco
    const tokenRef = doc(db, 'rooms', roomId, 'map_tokens', id);
    await updateDoc(tokenRef, { x, y });
  };

  const handleRemoveToken = async (id) => {
    if (!isGM) return;
    try {
      await deleteDoc(doc(db, 'rooms', roomId, 'map_tokens', id));
      setSelectedTokenId(null);
      toast.success("Token removido.");
    } catch (e) { toast.error("Erro ao remover."); }
  };

  // --- ARRASTAR E SOLTAR (BÁSICO) ---
  // Nota: Para um sistema drag-n-drop complexo, usaríamos bibliotecas. 
  // Aqui faremos um click-to-move simples para garantir compatibilidade mobile.
  const handleMapClick = (e) => {
    if (!selectedTokenId) return;
    // Pega coordenadas relativas ao container do mapa
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / GRID_SIZE);
    const y = Math.floor((e.clientY - rect.top) / GRID_SIZE);
    
    handleMoveToken(selectedTokenId, x, y);
    setSelectedTokenId(null); // Deseleciona após mover
  };

  return (
    <div className="relative w-full h-[600px] bg-[#1a1a1a] overflow-hidden border border-[#333] rounded-lg shadow-inner select-none">
      
      {/* BACKGROUND GRID */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', 
          backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px` 
        }} 
      />

      {/* ÁREA DE CLIQUE PARA MOVER */}
      <div className="absolute inset-0 z-10" onClick={handleMapClick}>
        {/* Renderiza os Tokens */}
        {tokens.map(token => (
          <div
            key={token.id}
            onClick={(e) => {
              e.stopPropagation(); // Evita acionar o click do mapa
              setSelectedTokenId(selectedTokenId === token.id ? null : token.id);
            }}
            className={`absolute transition-all duration-300 cursor-pointer flex flex-col items-center justify-center
              ${selectedTokenId === token.id ? 'z-50 scale-110 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'z-20'}
            `}
            style={{
              width: token.size * GRID_SIZE,
              height: token.size * GRID_SIZE,
              left: token.x * GRID_SIZE,
              top: token.y * GRID_SIZE,
            }}
          >
            {/* Imagem do Token */}
            <div className={`w-[90%] h-[90%] rounded-full overflow-hidden border-2 ${token.type === 'npc' ? 'border-red-500' : 'border-blue-500'} bg-black`}>
              <img src={token.image} alt={token.name} className="w-full h-full object-cover" />
            </div>
            
            {/* Nome/Barra de Vida Mini */}
            <div className="absolute -bottom-2 bg-black/80 px-2 py-0.5 rounded text-[10px] text-white whitespace-nowrap border border-gray-700">
               {token.name}
            </div>

            {/* Controles do Token Selecionado (Apenas GM) */}
            {selectedTokenId === token.id && isGM && (
               <div className="absolute -top-4 -right-4 bg-[#1a1a1a] rounded-full border border-red-500 p-1 cursor-pointer hover:bg-red-900" onClick={(e) => { e.stopPropagation(); handleRemoveToken(token.id); }}>
                  <Trash2 size={12} className="text-red-500" />
               </div>
            )}
          </div>
        ))}
      </div>

      {/* HUD DO MESTRE */}
      {isGM && (
        <div className="absolute bottom-4 right-4 z-50">
          <Button onClick={() => setShowAddModal(true)} className="bg-[#b91c1c] hover:bg-[#991b1b] text-white shadow-lg flex gap-2">
            <Plus size={16} /> Adicionar Token
          </Button>
        </div>
      )}

      {/* MODAL DE ADICIONAR TOKEN */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] text-white max-w-md">
          <DialogHeader>
            <DialogTitle>Adicionar ao Mapa</DialogTitle>
          </DialogHeader>
          
          <Tabs defaultValue="characters" className="w-full">
            <TabsList className="bg-[#0f0f0f] w-full">
              <TabsTrigger value="characters" className="flex-1 data-[state=active]:bg-[#b91c1c]"><Users size={14} className="mr-2"/> Meus Personagens</TabsTrigger>
              <TabsTrigger value="npc" className="flex-1 data-[state=active]:bg-[#b91c1c]"><Ghost size={14} className="mr-2"/> Novo NPC</TabsTrigger>
            </TabsList>

            {/* TAB: MEUS PERSONAGENS */}
            <TabsContent value="characters" className="max-h-[300px] overflow-y-auto mt-4 space-y-2 custom-scrollbar">
              {myCharacters.length === 0 ? (
                <p className="text-gray-500 text-center py-4">Você não tem fichas criadas.</p>
              ) : (
                myCharacters.map(char => (
                  <div key={char.id} onClick={() => handleAddToken(char, 'pc')} className="flex items-center gap-3 p-2 rounded hover:bg-[#2a2a2a] cursor-pointer border border-transparent hover:border-[#444]">
                    <div className="w-10 h-10 rounded-full bg-black overflow-hidden border border-gray-600">
                      {char.profilePicture ? <img src={char.profilePicture} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-xs">{char.name[0]}</div>}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{char.name}</p>
                      <p className="text-[10px] text-gray-400">{char.classId} • NEX {char.nex}%</p>
                    </div>
                  </div>
                ))
              )}
            </TabsContent>

            {/* TAB: NOVO NPC */}
            <TabsContent value="npc" className="space-y-4 mt-4">
              <div>
                <Label>Nome do NPC/Criatura</Label>
                <Input value={newNpc.name} onChange={e => setNewNpc({...newNpc, name: e.target.value})} className="bg-[#0f0f0f] border-[#333]" placeholder="Ex: Zumbi de Sangue" />
              </div>
              <div>
                <Label>URL da Imagem</Label>
                <Input value={newNpc.image} onChange={e => setNewNpc({...newNpc, image: e.target.value})} className="bg-[#0f0f0f] border-[#333]" placeholder="https://..." />
              </div>
              <div>
                <Label>Tamanho (Quadros)</Label>
                <select 
                  className="w-full bg-[#0f0f0f] border border-[#333] rounded p-2 text-sm text-white"
                  value={newNpc.size}
                  onChange={e => setNewNpc({...newNpc, size: parseInt(e.target.value)})}
                >
                  <option value="1">Médio (1x1)</option>
                  <option value="2">Grande (2x2)</option>
                  <option value="3">Enorme (3x3)</option>
                  <option value="4">Colossal (4x4)</option>
                </select>
              </div>
              <Button onClick={() => handleAddToken(newNpc, 'npc')} className="w-full bg-[#b91c1c] hover:bg-[#991b1b]">
                Invocar NPC
              </Button>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
      
      {/* Instrução flutuante */}
      {selectedTokenId && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-xs border border-yellow-500 animate-pulse z-50">
          Clique no mapa para mover
        </div>
      )}
    </div>
  );
};

export default MapController;