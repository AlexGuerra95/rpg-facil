import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { 
  LogOut, Users, MessageSquare, Image as ImageIcon, Search, Skull, Zap, HelpCircle, 
  Dices, Map as MapIcon, Eye, EyeOff, Lock, Unlock, Copy, Check, Shield,
  Paperclip, Loader2, X, MonitorPlay
} from 'lucide-react'; 
import { toast } from 'sonner';
import { doc, updateDoc, arrayUnion, onSnapshot, setDoc, addDoc, collection, getDoc, deleteField } from 'firebase/firestore';
import { db } from '../services/firebase';
import LevelUpModal from '../components/LevelUpModal';

import CharacterSheet from '../components/CharacterSheet';
import CharacterSheetMini from '../components/CharacterSheetMini';
import ChatPanel from '../components/ChatPanel';
import TableView from '../components/TableView';
import InvestigationBoard from '../components/InvestigationBoard';
import BestiaryModal from '../components/BestiaryModal';
import SpecialPowerModal from '../components/SpecialPowerModal';
import AudioController from '../components/AudioController';
import TutorialModal from '../components/TutorialModal';
import DiceRollerModal from '../components/DiceRollerModal'; 
import MapController from '../components/MapController';

// --- NOVA LOGO B&W "RF" ---
const BWShieldLogo = () => (
  <div className="relative flex items-center justify-center w-10 h-10 bg-black rounded-lg border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
    <Shield className="w-7 h-7 text-white fill-black stroke-[1.5]" />
    <span className="absolute text-white font-black font-serif text-xs tracking-tighter" style={{ textShadow: '0 1px 2px black' }}>
      RF
    </span>
  </div>
);

// --- DISPLAY SEGURO DE CÓDIGO ---
const RoomCodeManager = ({ code, roomId, isLocked }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        toast.success("Código copiado!");
        setTimeout(() => setCopied(false), 2000);
    };

    const toggleLock = async () => {
        if (!roomId) return;
        try {
            const newState = !isLocked;
            await updateDoc(doc(db, 'rooms', roomId), { isLocked: newState });
            if (newState) {
                toast.error("SALA TRANCADA! Ninguém mais entra.");
            } else {
                toast.success("SALA ABERTA! Entrada permitida.");
            }
        } catch (e) {
            toast.error("Erro ao alterar segurança da sala.");
        }
    };

    return (
        <div className={`flex items-center gap-2 p-1.5 rounded-lg border transition-colors duration-300 ${isLocked ? 'bg-red-950/30 border-red-900' : 'bg-black border-white/20'}`}>
            <div className="flex flex-col px-2">
                <span className={`text-[8px] uppercase font-bold tracking-wider ${isLocked ? 'text-red-500' : 'text-gray-400'}`}>
                    {isLocked ? 'BLOQUEADO' : 'Código da Sala'}
                </span>
                <div className="flex items-center gap-2">
                    <span className={`font-mono font-bold text-lg ${isVisible ? 'text-white drop-shadow-sm' : 'text-gray-600 blur-md select-none'}`}>
                        {isVisible ? code : '••••••'}
                    </span>
                </div>
            </div>
            
            <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 hover:text-white" onClick={() => setIsVisible(!isVisible)} title={isVisible ? "Ocultar" : "Revelar"}>
                    {isVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                </Button>
                
                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 hover:text-white" onClick={copyToClipboard} title="Copiar">
                    {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                </Button>
                
                <div className={`w-px h-6 mx-1 ${isLocked ? 'bg-red-800' : 'bg-white/20'}`}></div>
                
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`h-7 w-7 transition-all ${isLocked ? 'text-red-500 hover:bg-red-900/50 hover:text-red-400' : 'text-green-500 hover:bg-green-900/30 hover:text-green-400'}`} 
                    onClick={toggleLock} 
                    title={isLocked ? "Destrancar Sala" : "Trancar Sala"}
                >
                    {isLocked ? <Lock size={16} strokeWidth={2.5} /> : <Unlock size={16} />}
                </Button>
            </div>
        </div>
    );
};

// --- HANDOUT SENDER ---
const HandoutSender = ({ roomId, players }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [selectedTargets, setSelectedTargets] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const realPlayers = players.filter(p => !p.isHost && !p.isMonster);

  const toggleTarget = (uid) => {
      if (selectedTargets.includes(uid)) {
          setSelectedTargets(selectedTargets.filter(id => id !== uid));
      } else {
          setSelectedTargets([...selectedTargets, uid]);
      }
  };

  const compressImage = (img, quality, width) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const scale = width / img.width;
      canvas.width = width;
      canvas.height = img.height * scale;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', quality);
  };

  const handleFileUpload = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      setIsProcessing(true);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
          const img = new Image();
          img.src = event.target.result;
          img.onload = () => {
              let result = compressImage(img, 0.7, 1000);
              
              if (result.length > 800000) {
                  result = compressImage(img, 0.6, 800);
              }

              setUrl(result);
              if (!title) setTitle(file.name.split('.')[0]);
              setIsProcessing(false);
              toast.success("Imagem pronta!");
          };
      };
  };

  const sendHandout = async () => {
    if (!url.trim()) return;
    
    if (url.length > 950000) {
        toast.error("Imagem ainda muito pesada. Tente uma menor.");
        return;
    }

    try {
        setIsProcessing(true);
        
        const handoutsRef = collection(db, 'rooms', roomId, 'handouts');
        const docRef = await addDoc(handoutsRef, {
            image: url,
            title: title || 'Pista',
            targets: selectedTargets.length > 0 ? selectedTargets : null,
            timestamp: Date.now()
        });

        await updateDoc(doc(db, 'rooms', roomId), {
            activeHandoutId: docRef.id,
            activeHandout: deleteField(),
            activeHandoutTitle: title || 'Pista',
            handoutTimestamp: Date.now()
        });

        toast.success("Pista revelada!");
        setIsOpen(false); setUrl(''); setTitle(''); setSelectedTargets([]);
    } catch (error) { 
        console.error("Erro Handout:", error);
        if (error.code === 'resource-exhausted') {
            toast.error("Limite de espaço atingido ou cota excedida.");
        } else {
            toast.error("Erro ao enviar. Tente recarregar a página.");
        }
    } finally {
        setIsProcessing(false);
    }
  };

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setIsOpen(true)} className="bg-[#1a1a1a] border-[#2a2a2a] text-white hover:bg-[#2a2a2a]">
        <ImageIcon className="w-4 h-4 mr-2 text-blue-400" /> Enviar Pista
      </Button>
      
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a]">
            <DialogHeader><DialogTitle className="text-white">Enviar Pista (Ilimitado)</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-2">
                <div className="space-y-2">
                    <Label className="text-white">Conteúdo</Label>
                    <div className="flex gap-2">
                        <Input 
                            value={url.startsWith('data:') ? 'Imagem Carregada (Pronta)' : url} 
                            onChange={(e) => !url.startsWith('data:') && setUrl(e.target.value)}
                            placeholder="Link ou Upload..." 
                            className={`bg-[#0f0f0f] border-[#333] flex-1 text-xs ${url.startsWith('data:') ? 'text-green-500 font-bold' : 'text-white'}`}
                            readOnly={url.startsWith('data:')}
                        />
                        {url.startsWith('data:') ? (
                            <Button variant="outline" className="bg-red-900/20 border-red-900/50 hover:bg-red-900/40 px-3" onClick={() => { setUrl(''); setTitle(''); }} title="Remover">
                                <X className="text-red-500 w-4 h-4" />
                            </Button>
                        ) : (
                            <div className="relative">
                                <input type="file" id="handout-upload" className="hidden" accept="image/*" onChange={handleFileUpload} />
                                <Button variant="outline" className="bg-[#2a2a2a] border-[#333] hover:bg-[#333] px-3" onClick={() => document.getElementById('handout-upload').click()} disabled={isProcessing} title="Upload">
                                    {isProcessing ? <Loader2 className="animate-spin text-white w-4 h-4" /> : <Paperclip className="text-white w-4 h-4" />}
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
                <div className="space-y-2"><Label className="text-white">Título</Label><Input value={title} onChange={(e)=>setTitle(e.target.value)} className="bg-[#0f0f0f] text-white border-[#333]"/></div>
                <div className="space-y-2 bg-[#0f0f0f] p-3 rounded border border-[#333]">
                    <Label className="text-white text-xs uppercase tracking-wider">Quem vai ver?</Label>
                    <div className="flex flex-col gap-2 max-h-[150px] overflow-y-auto custom-scrollbar">
                        <label className="flex items-center gap-2 cursor-pointer hover:bg-white/5 p-1 rounded">
                            <input type="checkbox" checked={selectedTargets.length === 0} onChange={() => setSelectedTargets([])} className="accent-[#b91c1c]" />
                            <span className="text-sm text-white font-bold">Todos na Mesa</span>
                        </label>
                        <div className="h-px bg-[#333] w-full my-1"></div>
                        {realPlayers.map(p => (
                            <label key={p.uid} className="flex items-center gap-2 cursor-pointer hover:bg-white/5 p-1 rounded">
                                <input type="checkbox" checked={selectedTargets.includes(p.uid)} onChange={() => toggleTarget(p.uid)} className="accent-[#b91c1c]" />
                                <span className="text-sm text-gray-300">{p.nickname} <span className="text-gray-500 text-xs">({p.characterName})</span></span>
                            </label>
                        ))}
                    </div>
                </div>
                <Button onClick={sendHandout} disabled={isProcessing || !url} className="w-full bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold">
                    {isProcessing ? 'Processando...' : 'Revelar Agora'}
                </Button>
            </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

// --- HANDOUT RECEIVER ---
const HandoutReceiver = ({ roomId, isHost, myUid, myCharacterId }) => {
  const [handout, setHandout] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!roomId) return;
    
    const unsub = onSnapshot(doc(db, 'rooms', roomId), async (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        
        if (data.activeHandoutId && data.handoutTimestamp > (Date.now() - 60000)) {
            
            if (!handout || handout.id !== data.activeHandoutId) {
                setLoading(true);
                try {
                    const handoutRef = doc(db, 'rooms', roomId, 'handouts', data.activeHandoutId);
                    const handoutSnap = await getDoc(handoutRef);
                    
                    if (handoutSnap.exists()) {
                        const h = { id: handoutSnap.id, ...handoutSnap.data() };
                        
                        if (isHost || !h.targets || h.targets.includes(myUid)) {
                            const finalUrl = h.image || h.url;
                            setHandout({ ...h, url: finalUrl });
                        }
                    }
                } catch (e) {
                    console.error("Erro ao baixar pista", e);
                } finally {
                    setLoading(false);
                }
            }
        }
      }
    }); 
    return unsub;
  }, [roomId, isHost, myUid]);

  const saveClue = async () => { 
      if (!handout) return; 
      try { 
          if (myCharacterId) {
            await updateDoc(doc(db, 'characters', myCharacterId), { clues: arrayUnion({ url: handout.url, title: handout.title }) }); 
            toast.success("Salvo no seu Mural!"); 
          } else { toast.error("Você não tem uma ficha para salvar isso."); }
          setHandout(null); 
      } catch (error) { toast.error("Erro ao salvar"); } 
  };
  
  if (!handout && !loading) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 animate-in fade-in duration-300">
        <div className="max-w-4xl w-full bg-[#1a1a1a] border border-[#2a2a2a] p-2 rounded-lg shadow-2xl flex flex-col items-center">
            {loading ? (
                <div className="p-10 flex flex-col items-center text-white">
                    <Loader2 className="animate-spin w-10 h-10 mb-2 text-[#b91c1c]" />
                    <p>Baixando Arquivo...</p>
                </div>
            ) : (
                <>
                    <h3 className="text-white text-center mb-2 text-xl font-bold font-serif">{handout.title}</h3>
                    <img src={handout.url} alt="Handout" className="w-full h-auto max-h-[75vh] object-contain rounded"/>
                    <div className="mt-4 flex justify-center gap-4 w-full">
                        {!isHost && <Button onClick={saveClue} className="bg-[#facc15] text-black font-bold hover:bg-[#eab308]"><Search className="w-4 h-4 mr-2" /> Salvar no Mural</Button>}
                        <Button variant="outline" onClick={() => setHandout(null)} className="text-white border-white hover:bg-white/10">Fechar</Button>
                    </div>
                </>
            )}
        </div>
    </div>
  );
};

// ============================================================
// COMPONENTE DO MODO STREAMER (INDEPENDENTE)
// ============================================================
const StreamerView = ({ roomId }) => {
  const [roomData, setRoomData] = useState(null);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [handout, setHandout] = useState(null);

  // Listener da sala (para mapSettings, mapView e handouts)
  useEffect(() => {
    if (!roomId) return;
    
    const roomRef = doc(db, 'rooms', roomId);
    const unsub = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        setRoomData(snapshot.data());
        setLoading(false);
      } else {
        setRoomData(null);
        setLoading(false);
      }
    });
    
    return () => unsub();
  }, [roomId]);

  // Listener dos players/tokens (SUBCOLEÇÃO)
  useEffect(() => {
    if (!roomId) return;
    
    const playersRef = collection(db, 'rooms', roomId, 'players');
    const unsub = onSnapshot(playersRef, (snapshot) => {
      const tokensList = snapshot.docs.map(d => ({
        ...d.data(),
        uid: d.id
      }));
      setPlayers(tokensList);
    });
    
    return () => unsub();
  }, [roomId]);

  // Listener de handouts para o streamer
  useEffect(() => {
    if (!roomId || !roomData) return;
    
    if (roomData.activeHandoutId && roomData.handoutTimestamp > (Date.now() - 60000)) {
      if (!handout || handout.id !== roomData.activeHandoutId) {
        const fetchHandout = async () => {
          try {
            const handoutRef = doc(db, 'rooms', roomId, 'handouts', roomData.activeHandoutId);
            const handoutSnap = await getDoc(handoutRef);
            
            if (handoutSnap.exists()) {
              const h = { id: handoutSnap.id, ...handoutSnap.data() };
              if (!h.targets) {
                const finalUrl = h.image || h.url;
                setHandout({ ...h, url: finalUrl });
              }
            }
          } catch (e) {
            console.error("Erro ao baixar pista no stream", e);
          }
        };
        fetchHandout();
      }
    }
  }, [roomId, roomData?.activeHandoutId, roomData?.handoutTimestamp, handout]);

  if (loading) {
    return (
      <div className="h-screen w-full bg-black flex flex-col items-center justify-center text-white">
        <Loader2 className="w-12 h-12 animate-spin text-[#b91c1c] mb-4" />
        <p className="text-xl font-bold">Conectando à Mesa...</p>
        <p className="text-sm text-gray-500 mt-2">Room ID: {roomId}</p>
      </div>
    );
  }

  if (!roomData) {
    return (
      <div className="h-screen w-full bg-black flex flex-col items-center justify-center text-white">
        <X className="w-16 h-16 text-red-500 mb-4" />
        <p className="text-2xl font-bold">Sessão Encerrada</p>
        <p className="text-gray-500 mt-2">A mesa foi fechada pelo Mestre.</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-black overflow-hidden relative">
      <style>{`::-webkit-scrollbar { display: none; } body { overflow: hidden; }`}</style>
      
      <div className="absolute inset-0 z-0">
        <TableView 
          players={players} 
          mapSettings={roomData.mapSettings} 
          isStreamMode={true}
          syncedView={roomData.mapView || null}
        />
      </div>

      {handout && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-8 animate-in fade-in duration-500">
          <div className="max-w-5xl w-full flex flex-col items-center">
            <h3 className="text-white text-center mb-4 text-3xl font-bold font-serif tracking-wide">
              {handout.title}
            </h3>
            <img 
              src={handout.url} 
              alt="Pista" 
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl border border-white/10"
            />
          </div>
          <button 
            onClick={() => setHandout(null)}
            className="absolute top-4 right-4 text-white/50 hover:text-white text-sm"
          >
            ✕ Fechar
          </button>
        </div>
      )}

      <div className="absolute bottom-4 right-4 z-50 flex items-center gap-2 bg-black/80 px-3 py-1.5 rounded-full border border-red-500/30">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        <span className="text-red-500 text-xs font-bold uppercase tracking-wider">LIVE</span>
      </div>
    </div>
  );
};

// --- GAME ROOM ---
const GameRoom = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const isStreamMode = searchParams.get('mode') === 'stream';
  const streamRoomId = searchParams.get('roomId');

  const { currentRoom, isHost, leaveRoom, removePlayer, roomPlayers } = useGame();
  const { user, nickname } = useAuth();

  const [selectedSheetData, setSelectedSheetData] = useState(null);
  const [showChat, setShowChat] = useState(true);
  const [showInvestigation, setShowInvestigation] = useState(false);
  const [showBestiary, setShowBestiary] = useState(false);
  const [showPowerModal, setShowPowerModal] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false); 
  const [showDiceRoller, setShowDiceRoller] = useState(false); 
  const [showMapController, setShowMapController] = useState(false);

  const [clues, setClues] = useState([]);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [prevNex, setPrevNex] = useState(0);
  const [charClassId, setCharClassId] = useState('combatente'); 

  const myPlayer = roomPlayers.find(p => p.uid === user?.uid);
  const myCharacterId = myPlayer?.characterId;

  const openStreamerWindow = () => {
    if (!currentRoom?.id) {
      toast.error("Sala não encontrada!");
      return;
    }
    const streamUrl = `${window.location.origin}${window.location.pathname}?mode=stream&roomId=${currentRoom.id}`;
    window.open(streamUrl, 'RPG_Stream_View', 'width=1280,height=720,menubar=no,toolbar=no,location=no,status=no');
    toast.success("Janela do Streamer aberta! Use como fonte no OBS.");
  };

  useEffect(() => {
    if (!currentRoom?.id || isStreamMode) return;
    const unsub = onSnapshot(doc(db, 'rooms', currentRoom.id), (docSnap) => {
        if (!docSnap.exists()) {
            toast.warning("A sessão foi encerrada pelo Mestre.");
            navigate('/');
        }
    });
    return () => unsub();
  }, [currentRoom?.id, navigate, isStreamMode]);

  useEffect(() => {
    if (isStreamMode) return;
    
    const onBackButtonEvent = (e) => {
        e.preventDefault();
        if (window.confirm("Você vai sair da mesa. Tem certeza?")) {
            leaveRoom(); navigate('/'); 
        } else {
            window.history.pushState(null, null, window.location.pathname);
        }
    };
    window.history.pushState(null, null, window.location.pathname);
    window.addEventListener('popstate', onBackButtonEvent);
    const onBeforeUnload = (e) => { e.preventDefault(); e.returnValue = ''; return ''; };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
        window.removeEventListener('popstate', onBackButtonEvent);
        window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [isStreamMode, leaveRoom, navigate]);

  useEffect(() => {
    if (isHost || isStreamMode) { setClues([]); return; }
    if (myCharacterId) {
      const unsub = onSnapshot(doc(db, 'characters', myCharacterId), (docSnap) => {
        if (docSnap.exists()) {
            const data = docSnap.data();
            setClues(data.clues || []);
            if (prevNex > 0 && data.nex > prevNex) {
                setShowLevelUp(true);
                toast.success("NÍVEL AUMENTADO!");
                const audio = new Audio('/sounds/levelup.mp3'); 
                audio.play().catch(()=>{});
            }
            setPrevNex(data.nex);
            setCharClassId(data.classId);
        }
      });
      return unsub;
    }
  }, [myCharacterId, isHost, prevNex, isStreamMode]);

  const handleSummonCreature = async (creature, imageUrl) => {
    if (!currentRoom?.id) return;

    try {
      const monsterId = `npc-${Date.now()}`;
      
      let finalAvatar = imageUrl || creature.image;
      
      if (!finalAvatar) {
          if (creature.element && creature.element !== 'medo') {
             finalAvatar = `/elementos/${creature.element.toLowerCase()}.png`;
          } else {
             finalAvatar = 'https://via.placeholder.com/150?text=NPC';
          }
      }

      let tokenSize = 1;
      if (creature.size === 'Grande') tokenSize = 2;
      if (creature.size === 'Enorme') tokenSize = 3;
      if (creature.size === 'Colossal') tokenSize = 4;

      const monsterData = { 
          uid: monsterId,
          nickname: creature.name, 
          isHost: false, 
          isMonster: true, 
          tokenSize: tokenSize,
          avatar: finalAvatar, 
          avatarPositionY: 20,
          x: 50, 
          y: 50,
          conditions: [], 
          name: creature.name, 
          classId: 'Ameaça', 
          originId: creature.element || 'medo', 
          nex: creature.vd || 0, 
          attributes: creature.stats || { pv: 10, defense: 10, agi: 1, for: 1, int: 1, pre: 1, vig: 1 }, 
          stats: creature.stats || { pv: 10, defense: 10, agi: 1, for: 1, int: 1, pre: 1, vig: 1 }, 
          attacks: creature.attacks || [], 
          description: creature.description || '',
          currentPv: creature.stats?.pv || 10,
          maxPv: creature.stats?.pv || 10,
          defense: creature.stats?.defense || 10
      };

      await setDoc(doc(db, 'rooms', currentRoom.id, 'players', monsterId), monsterData);

      toast.success(`${creature.name} invocado!`); 
      setShowBestiary(false);
    } catch (error) { 
        console.error(error);
        toast.error("Erro ao invocar criatura."); 
    }
  };

  // MODO STREAMER
  if (isStreamMode) {
    if (!streamRoomId) {
      return (
        <div className="h-screen w-full bg-black flex flex-col items-center justify-center text-white">
          <X className="w-16 h-16 text-red-500 mb-4" />
          <p className="text-2xl font-bold">Erro: Room ID não encontrado</p>
          <p className="text-gray-500 mt-2">Abra o modo stream pelo botão na sala.</p>
        </div>
      );
    }
    return <StreamerView roomId={streamRoomId} />;
  }

  // LOADING
  if (!currentRoom) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center text-white">
        <Loader2 className="w-8 h-8 animate-spin mr-3" />
        Carregando Realidade...
      </div>
    );
  }

  // MODO NORMAL
  return (
    <div className="min-h-screen bg-[#050505] p-4 pb-20 md:pb-4">
      {/* HEADER PRINCIPAL */}
      <div className="flex flex-col xl:flex-row items-center justify-between mb-6 gap-4 bg-black p-3 rounded-xl border border-white/20 shadow-lg">
        
        <div className="flex items-center gap-3 w-full xl:w-auto justify-center xl:justify-start">
            <BWShieldLogo />
            <div>
                <h1 className="text-2xl font-black text-white tracking-tighter leading-none" style={{ fontFamily: 'serif' }}>RPG FÁCIL</h1>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Virtual Tabletop</p>
            </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
            {isHost && (
                <RoomCodeManager 
                    code={currentRoom.roomCode} 
                    roomId={currentRoom.id} 
                    isLocked={currentRoom.isLocked || false} 
                />
            )}
            
            <div className="hidden md:block h-8 w-px bg-white/20"></div>

            <div className="flex items-center gap-2 bg-black px-3 py-1.5 rounded-lg border border-white/20">
                <div className={`w-2 h-2 rounded-full ${isHost ? 'bg-white animate-pulse shadow-[0_0_5px_white]' : 'bg-green-500'} `}></div>
                <span className="text-white font-bold text-sm truncate max-w-[150px]">{nickname}</span>
                <span className={`text-[10px] uppercase border px-1.5 rounded ${isHost ? 'border-white text-white font-bold' : 'border-green-500 text-green-500'}`}>
                    {isHost ? 'Mestre' : 'Agente'}
                </span>
            </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center xl:justify-end w-full xl:w-auto">
          {isHost && <HandoutSender roomId={currentRoom.id} players={roomPlayers} />}
          
          {isHost && (
            <Button variant="outline" size="sm" onClick={() => setShowMapController(true)} className="bg-black text-white border-white/30 hover:bg-white/10 hover:border-white">
                <MapIcon className="w-4 h-4 mr-2" /> Mapa Tático
            </Button>
          )}

          {isHost && (
            <Button variant="outline" size="sm" onClick={() => setShowPowerModal(true)} className="bg-black text-white border-white/30 hover:bg-white/10 hover:border-white">
                <Zap className="w-4 h-4 mr-2" /> Conceder Poder
            </Button>
          )}
          
          {isHost && (
            <Button variant="outline" size="sm" onClick={() => setShowBestiary(true)} className="bg-black text-white border-white/20 hover:bg-white/10">
                <Skull className="w-4 h-4 mr-2" /> Bestiário
            </Button>
          )}

          {isHost && (
            <Button variant="outline" size="sm" onClick={openStreamerWindow} className="bg-purple-900/30 text-purple-200 border-purple-500/30 hover:bg-purple-900/50 hover:border-purple-500/50" title="Abrir janela limpa para OBS">
                <MonitorPlay className="w-4 h-4 mr-2" /> Stream
            </Button>
          )}

          <Button variant="outline" size="sm" onClick={() => setShowDiceRoller(true)} className="bg-black text-white border-white/20 hover:bg-white/10">
            <Dices className="w-4 h-4 mr-2" /> Dados
          </Button>

          <Button variant="outline" size="sm" onClick={() => setShowInvestigation(true)} className="bg-black text-white border-white/20 hover:bg-white/10">
            <Search className="w-4 h-4 mr-2" /> Mural
          </Button>

          <Button variant="ghost" size="icon" onClick={() => setShowTutorial(true)} className="text-gray-400 hover:text-white" title="Ajuda"><HelpCircle className="w-5 h-5" /></Button>
          <Button variant="ghost" size="icon" onClick={() => setShowChat(!showChat)} className={`${showChat ? 'text-white' : 'text-gray-400'}`} title="Chat"><MessageSquare className="w-5 h-5" /></Button>
          
          <Button variant="destructive" size="icon" onClick={() => { if(window.confirm('Sair da mesa?')) { leaveRoom(); navigate('/'); } }} title="Sair da Sala" className="bg-red-900 hover:bg-red-800 border border-red-800/50">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <TableView players={roomPlayers} mapSettings={currentRoom.mapSettings} />
          
          {isHost && (
            <Card className="bg-[#1a1a1a]/90 backdrop-blur-md border-white/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-4"><Users className="w-5 h-5 text-white" /><h2 className="text-xl font-bold text-white font-serif">Agentes & Ameaças</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {roomPlayers.filter(p => p.uid !== currentRoom.hostUid).map(player => (
                      <CharacterSheetMini 
                        key={player.uid} 
                        characterId={player.characterId} 
                        playerName={player.nickname} 
                        isMonster={player.isMonster} 
                        monsterStats={player.stats} 
                        onClick={() => setSelectedSheetData(player.isMonster ? player : { id: player.characterId })} 
                        onRemove={() => removePlayer(player.uid)} 
                      />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {!isHost && (
            <Card className="bg-[#1a1a1a]/90 border-white/10">
                <CardContent className="p-4">
                    <div className="flex justify-between mb-4"><h2 className="text-white font-bold text-xl font-serif">Sua Ficha</h2></div>
                    <CharacterSheet characterId={myCharacterId} readOnly={false} />
                </CardContent>
            </Card>
          )}
        </div>

        {showChat && (
            <div className="lg:col-span-1 h-[600px] lg:h-auto">
                <ChatPanel roomId={currentRoom.id} isHost={isHost} />
            </div>
        )}
      </div>
      
      <HandoutReceiver roomId={currentRoom.id} isHost={isHost} myUid={user?.uid} myCharacterId={myCharacterId} />
      <InvestigationBoard isOpen={showInvestigation} onClose={() => setShowInvestigation(false)} clues={clues} />
      <BestiaryModal isOpen={showBestiary} onClose={() => setShowBestiary(false)} onSummon={handleSummonCreature} />
      <SpecialPowerModal isOpen={showPowerModal} onClose={() => setShowPowerModal(false)} players={roomPlayers} />
      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
      <DiceRollerModal isOpen={showDiceRoller} onClose={() => setShowDiceRoller(false)} />
      <LevelUpModal isOpen={showLevelUp} onClose={() => setShowLevelUp(false)} nex={prevNex} classId={charClassId} />
      
      {isHost && (
          <MapController isOpen={showMapController} onClose={() => setShowMapController(false)} roomId={currentRoom.id} currentMap={currentRoom.mapSettings} />
      )}

      {isHost && selectedSheetData && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-[#0a0a0a] w-full max-w-4xl h-[90vh] overflow-y-auto rounded-lg border border-white/30 relative flex flex-col shadow-2xl">
              <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black sticky top-0 z-10">
                <h3 className="text-white font-bold flex items-center gap-2">
                    Visualizando: <span className="text-white/70">{selectedSheetData.nickname || selectedSheetData.name}</span>
                </h3>
                <Button variant="ghost" onClick={() => setSelectedSheetData(null)} className="text-white hover:text-red-500"><LogOut className="w-5 h-5 rotate-180" /></Button>
              </div>
              <div className="p-4">
                <CharacterSheet characterId={selectedSheetData.id} initialData={selectedSheetData.id ? null : selectedSheetData} readOnly={false} isGM={true} />
              </div>
            </div>
          </div>
      )}
      
      <AudioController roomId={currentRoom.id} isHost={isHost} />
    </div>
  );
};

export default GameRoom;