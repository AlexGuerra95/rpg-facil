import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useGame } from '../contexts/GameContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Card, CardContent } from '../components/ui/card';
import { 
  Skull, Users, FileText, Upload, UserPlus, 
  Zap, Brain, Droplet, Hourglass, Fingerprint, Image as ImageIcon, HelpCircle, Lock, Loader2, LogIn, Plus, Edit2, Shield, Check, Copy, Eye, EyeOff, User
} from 'lucide-react';
import { toast } from 'sonner';
import { compressImage } from '../utils/imageCompressor';
import { ASSETS } from '../utils/assets'; 
import TutorialModal from '../components/TutorialModal';
import { collection, addDoc, query, where, getDocs, updateDoc, arrayUnion, doc, writeBatch } from 'firebase/firestore'; 
// IMPORTANTE: updateProfile para renomear sem trocar UID
import { updateProfile } from 'firebase/auth';
import { db } from '../services/firebase';

// --- LORE DOS ELEMENTOS ---
const ELEMENT_LORE = {
  sangue: {
    title: "SANGUE",
    desc: "A entidade do Sentimento. Busca a intensidade, a dor, o amor e a fome. Tudo que é visceral pertence ao Sangue.",
    relation: "Oprime CONHECIMENTO // Oprimido por MORTE",
    colorClass: "text-red-500",
    borderClass: "border-red-600",
    bgClass: "bg-red-950/90"
  },
  conhecimento: {
    title: "CONHECIMENTO",
    desc: "A entidade da Razão. Busca a lógica, o equilíbrio e a reescrita da realidade através de sigilos e saber.",
    relation: "Oprime ENERGIA // Oprimido por SANGUE",
    colorClass: "text-amber-500",
    borderClass: "border-amber-500",
    bgClass: "bg-amber-950/90"
  },
  energia: {
    title: "ENERGIA",
    desc: "A entidade do Caos. O intangível, a transformação constante, o calor e a luz que cegam.",
    relation: "Oprime MORTE // Oprimido por CONHECIMENTO",
    colorClass: "text-purple-500",
    borderClass: "border-purple-500",
    bgClass: "bg-purple-950/90"
  },
  morte: {
    title: "MORTE",
    desc: "A entidade do Tempo. O fim inevitável, a espiral que distorce os momentos e o lodo que consome tudo.",
    relation: "Oprime SANGUE // Oprimido por ENERGIA",
    colorClass: "text-zinc-400",
    borderClass: "border-zinc-500",
    bgClass: "bg-zinc-950/90"
  },
  medo: {
    title: "M̷E̷D̷O̷",
    desc: "?? O I̶m̶p̶o̶s̶s̶í̶v̶e̶l ?? Nã̶o h̶á r̶e̶g̶r̶a̶s. ?? O Infinito. ??",
    relation: "????????????????",
    colorClass: "text-white",
    borderClass: "border-white",
    bgClass: "bg-black"
  }
};

// --- ÍCONE DO GOOGLE (SVG) ---
const GoogleIcon = () => (
  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

// --- ELEMENTOS VISUAIS ---
const ElementIcon = ({ type, size = "md", className = "", onHover, onLeave }) => {
  const [error, setError] = useState(false);
  const config = {
    sangue: { icon: Droplet, color: '#b91c1c', img: ASSETS.LOGO.SANGUE, glow: 'bg-red-600/40', hoverGlow: 'group-hover:bg-red-600/80', hoverShadow: 'group-hover:drop-shadow-[0_0_25px_rgba(239,68,68,1)]' },
    conhecimento: { icon: Brain, color: '#eab308', img: ASSETS.LOGO.CONHECIMENTO, glow: 'bg-amber-500/40', hoverGlow: 'group-hover:bg-amber-500/80', hoverShadow: 'group-hover:drop-shadow-[0_0_25px_rgba(234,179,8,1)]' },
    energia: { icon: Zap, color: '#a855f7', img: ASSETS.LOGO.ENERGIA, glow: 'bg-purple-600/40', hoverGlow: 'group-hover:bg-purple-600/80', hoverShadow: 'group-hover:drop-shadow-[0_0_25px_rgba(168,85,247,1)]' },
    morte: { icon: Skull, color: '#71717a', img: ASSETS.LOGO.MORTE, glow: 'bg-zinc-800/40', hoverGlow: 'group-hover:bg-black/90', hoverShadow: 'group-hover:drop-shadow-[0_0_30px_rgba(0,0,0,1)] group-hover:brightness-75' },
    medo: { icon: Fingerprint, color: '#ffffff', img: ASSETS.LOGO.MEDO, glow: 'bg-white/10', hoverGlow: 'group-hover:bg-white/60', hoverShadow: 'group-hover:drop-shadow-[0_0_30px_rgba(255,255,255,1)] group-hover:brightness-125' }
  };
  const el = config[type];
  const Icon = el.icon;
  const sizeClass = size === "lg" ? "w-24 h-24" : "w-14 h-14"; 
  const iconSize = size === "lg" ? "w-12 h-12" : "w-8 h-8";
  
  return (
    <div 
        className={`relative flex items-center justify-center group cursor-pointer ${className}`}
        onMouseEnter={() => onHover && onHover(type)}
        onMouseLeave={() => onLeave && onLeave()}
        onClick={() => onHover && onHover(type)} 
    >
      {!error ? (
        <>
          <div className={`absolute inset-0 ${el.glow} blur-2xl rounded-full -z-10 opacity-60 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100 ${el.hoverGlow}`}></div>
          <img src={el.img} alt={type} className={`${sizeClass} object-contain drop-shadow-[0_0_15px_${el.color}] transition-all duration-300 group-hover:scale-110 ${el.hoverShadow}`} onError={() => setError(true)} />
        </>
      ) : (
        <div className={`bg-[#0f0f0f] p-3 rounded-full border border-[${el.color}] shadow-[0_0_15px_${el.color}] transition-transform group-hover:scale-110`}><Icon className={`${iconSize}`} style={{ color: el.color }} /></div>
      )}
    </div>
  );
};

const ElementsWheel = ({ className = "" }) => {
    const [hoveredEl, setHoveredEl] = useState(null);

    return (
        <div className={`relative select-none flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 rounded-full border border-white/5 shadow-[0_0_50px_rgba(255,255,255,0.05)] animate-spin-slow" style={{ animationDuration: '120s' }}></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"><ElementIcon type="sangue" onHover={setHoveredEl} onLeave={() => setHoveredEl(null)} /></div>
          <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 z-20"><ElementIcon type="conhecimento" onHover={setHoveredEl} onLeave={() => setHoveredEl(null)} /></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20"><ElementIcon type="energia" onHover={setHoveredEl} onLeave={() => setHoveredEl(null)} /></div>
          <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 z-20"><ElementIcon type="morte" onHover={setHoveredEl} onLeave={() => setHoveredEl(null)} /></div>
          <div className="absolute z-30"><ElementIcon type="medo" size="lg" onHover={setHoveredEl} onLeave={() => setHoveredEl(null)} /></div>

          {hoveredEl && (
             <div className="absolute z-50 pointer-events-none animate-in fade-in zoom-in duration-200">
                <div className={`
                    w-64 p-4 rounded-lg border backdrop-blur-md shadow-2xl flex flex-col gap-2
                    ${ELEMENT_LORE[hoveredEl].bgClass} ${ELEMENT_LORE[hoveredEl].borderClass}
                    ${hoveredEl === 'medo' ? 'font-mono tracking-tighter' : 'font-serif'}
                `}>
                    <h3 className={`font-bold text-lg ${ELEMENT_LORE[hoveredEl].colorClass} uppercase tracking-widest border-b border-white/10 pb-1`}>
                        {ELEMENT_LORE[hoveredEl].title}
                    </h3>
                    <p className={`text-xs text-gray-200 leading-relaxed ${hoveredEl === 'medo' ? 'blur-[0.5px]' : ''}`}>
                        {ELEMENT_LORE[hoveredEl].desc}
                    </p>
                    <div className={`text-[10px] font-bold uppercase mt-1 p-1 rounded bg-black/30 text-center border border-white/5 ${ELEMENT_LORE[hoveredEl].colorClass}`}>
                        {ELEMENT_LORE[hoveredEl].relation}
                    </div>
                </div>
             </div>
          )}
        </div>
    );
};

// --- COMPONENTE PRINCIPAL DO LOBBY ---
const Lobby = () => {
  const navigate = useNavigate();
  const { nickname, loginAnonymously, loginWithGoogle, isAuthenticated, user } = useAuth();
  const { createRoom, joinRoom, loadCharacters, characters } = useGame();

  const [showNicknameModal, setShowNicknameModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCharacterSelect, setShowCharacterSelect] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  
  const [inputNickname, setInputNickname] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [hostAvatar, setHostAvatar] = useState('');
  const [actionType, setActionType] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setShowNicknameModal(true);
    } else {
        if(nickname) setInputNickname(nickname);
    }
  }, [isAuthenticated, nickname]);

  useEffect(() => {
    if (isAuthenticated) {
      loadCharacters();
    }
  }, [isAuthenticated]);

  // --- CORREÇÃO 1: LÓGICA DE LOGIN/RENOMEAÇÃO ---
  const handleLogin = async () => {
    if (!inputNickname.trim()) {
      toast.error('Por favor, digite um apelido');
      return;
    }
    
    try {
      if (user) {
          // JÁ EXISTE: Só atualiza o perfil (NÃO cria outro usuário)
          await updateProfile(user, { displayName: inputNickname });
          toast.success("Apelido atualizado!");
          // O AuthContext vai detectar a mudança e atualizar o 'nickname' automaticamente
      } else {
          // NÃO EXISTE: Cria usuário anônimo
          await loginAnonymously(inputNickname);
          toast.success(`Bem-vindo, ${inputNickname}!`);
      }
      setShowNicknameModal(false);
    } catch (error) {
      console.error(error);
      toast.error('Erro ao salvar identificação');
    }
  };

  const handleGoogleLogin = async () => {
      const oldUid = user?.isAnonymous ? user.uid : null;
      try {
          const googleUser = await loginWithGoogle();
          if (oldUid && googleUser && oldUid !== googleUser.uid) {
             const q = query(collection(db, 'characters'), where('ownerUid', '==', oldUid));
             const snapshot = await getDocs(q);
             if (!snapshot.empty) {
                 const batch = writeBatch(db);
                 snapshot.forEach(doc => {
                     batch.update(doc.ref, { ownerUid: googleUser.uid });
                 });
                 await batch.commit();
                 toast.success(`Migramos ${snapshot.size} fichas para sua conta Google!`);
                 loadCharacters(); 
             }
          }
          setShowNicknameModal(false);
          toast.success("Conectado com Google!");
      } catch (error) {
          console.error(error);
          toast.error("Erro ao conectar com Google.");
      }
  };

  const handleCreateRoomClick = () => setShowCreateModal(true);

  const handleHostAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file);
      setHostAvatar(compressed);
      toast.success("Avatar carregado!");
    } catch (error) {
      toast.error("Erro ao processar imagem.");
    }
  };

  const handleConfirmCreateRoom = async () => {
    setIsLoading(true);
    try {
      const newCode = await createRoom(null, hostAvatar);
      toast.success(`Mesa criada! Código: ${newCode}`);
      navigate('/game');
    } catch (error) {
      toast.error(error.message || 'Erro ao criar mesa');
    } finally {
        setIsLoading(false);
    }
  };

  const handleJoinRoom = () => setShowJoinModal(true);

  const handleJoinConfirm = async () => {
    if (!roomCode.trim()) {
      toast.error('Digite o código da mesa');
      return;
    }
    setIsLoading(true);
    try {
        const q = query(collection(db, 'rooms'), where('roomCode', '==', roomCode.trim().toUpperCase()));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            toast.error("Sala não encontrada.");
            setIsLoading(false);
            return;
        }

        const roomData = querySnapshot.docs[0].data();
        
        if (roomData.isLocked) {
             toast.error("Esta sala foi trancada pelo Mestre.", {
                 icon: <Lock size={16} className="text-red-500" />,
                 style: { border: '1px solid #b91c1c', background: '#1a0505', color: '#fca5a5' }
             });
             setIsLoading(false);
             return;
        }

        setShowJoinModal(false);
        setActionType('join');
        setShowCharacterSelect(true);
    } catch (error) {
        console.error(error);
        toast.error("Erro ao verificar sala.");
    } finally {
        setIsLoading(false);
    }
  };

  const handleCharacterSelect = async (characterId) => {
    try {
      if (actionType === 'create') {
        await createRoom(characterId);
        navigate('/game');
      } else if (actionType === 'join') {
        await joinRoom(roomCode, characterId);
        toast.success('Entrou na mesa!');
        navigate('/game');
      }
    } catch (error) {
      toast.error(error.message || 'Erro ao processar ação');
    }
  };

  const openEditNickname = () => {
      setInputNickname(nickname || '');
      setShowNicknameModal(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 md:p-6 overflow-x-hidden overflow-y-auto relative">
      
      {/* Identificação do Sistema */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity group">
        <div className="w-2 h-2 bg-[#b91c1c] rounded-full shadow-[0_0_8px_#b91c1c] group-hover:animate-pulse"></div>
        <p className="text-xs md:text-sm text-gray-400 font-mono uppercase tracking-widest border-l border-gray-700 pl-3">
          <span className="md:hidden font-bold text-gray-200">Ordem v1.3</span>
          <span className="hidden md:inline">
            Sistema: <span className="text-gray-200 font-bold">Ordem Paranormal v1.3</span>
          </span>
        </p>
      </div>

      {/* BOTÕES DE TOPO DIREITO */}
      <div className="absolute top-6 right-6 z-50 flex gap-2">
        <Button 
            variant="ghost" 
            onClick={() => setShowNicknameModal(true)}
            className="text-white hover:bg-white/20 gap-2 border border-white/20 rounded-full px-4 bg-black/50 backdrop-blur-sm shadow-lg"
        >
            <User size={20} /> 
            <span className="text-xs font-bold uppercase">{nickname ? 'Perfil' : 'Entrar'}</span>
        </Button>

        <Button 
            variant="ghost" 
            onClick={() => setShowTutorial(true)}
            className="text-gray-400 hover:text-white hover:bg-white/10 gap-2 border border-white/10 rounded-full px-4 bg-black/50"
        >
            <HelpCircle className="w-5 h-5" /> <span className="hidden md:inline">Manual</span>
        </Button>
      </div>

      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-[#b91c1c]/10 to-transparent rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-tl from-[#a855f7]/10 to-transparent rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl py-12">
        <div className="text-center mb-16 flex flex-col items-center">
          
          <div className="relative mb-10 mt-16 md:mt-4"> 
            <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full"></div>
            <ElementsWheel className="w-40 h-40 md:w-64 md:h-64" /> 
          </div>
          
          <div className="flex items-center gap-4 mb-4">
             <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter" style={{ fontFamily: 'EB Garamond, serif', textShadow: '0 0 30px rgba(255,255,255,0.1)' }}>
                RPG FÁCIL
             </h1>
          </div>

          <div className="h-px w-32 bg-gradient-to-r from-transparent via-[#333] to-transparent mb-4"></div>
          <p className="text-sm md:text-base text-gray-500 tracking-[0.2em] font-light uppercase">
            Sua mesa, Sua aventura, Zero Complicação
          </p>
          
          {nickname && (
            <div className="mt-8 flex items-center gap-3 px-5 py-2 bg-[#0f0f0f] rounded-full border border-[#222] hover:border-[#333] transition-colors group">
              <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_5px_#22c55e]"></div>
              <p className="text-sm text-gray-400">
                Conectado como <span className="text-white font-bold ml-1">{nickname}</span>
              </p>
              <button onClick={openEditNickname} className="text-gray-500 hover:text-white transition-colors ml-2 p-1 rounded hover:bg-white/10" title="Alterar Apelido">
                  <Edit2 size={14} />
              </button>
            </div>
          )}
        </div>

        {/* MENU CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4 items-stretch pb-10">
          
          <Card 
            className="bg-[#0a0a0a] border-[#1f1f1f] hover:border-[#eab308] hover:bg-[#0f0f0f] transition-all duration-300 cursor-pointer group relative overflow-hidden h-full min-h-[12rem] shadow-lg"
            onClick={handleCreateRoomClick}
          >
            <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <Users className="w-32 h-32 text-white" />
            </div>
            <CardContent className="p-6 flex flex-col justify-start h-full relative z-10">
              <div className="mb-4 p-3 bg-[#151515] w-fit rounded-lg border border-[#222] group-hover:border-[#eab308]/50 transition-colors">
                <Brain className="w-6 h-6 text-[#eab308]" />
              </div>
              <h2 className="text-xl font-bold text-white font-serif mb-2">Criar Mesa</h2>
              <p className="text-xs text-gray-500 mt-2 group-hover:text-gray-300 transition-colors">
                Inicie uma nova investigação como Mestre.
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-[#0a0a0a] border-[#1f1f1f] hover:border-[#a855f7] hover:bg-[#0f0f0f] transition-all duration-300 cursor-pointer group relative overflow-hidden h-full min-h-[12rem] shadow-lg"
            onClick={handleJoinRoom}
          >
            <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <Zap className="w-32 h-32 text-white" />
            </div>
            <CardContent className="p-6 flex flex-col justify-start h-full relative z-10">
              <div className="mb-4 p-3 bg-[#151515] w-fit rounded-lg border border-[#222] group-hover:border-[#a855f7]/50 transition-colors">
                <UserPlus className="w-6 h-6 text-[#a855f7]" />
              </div>
              <h2 className="text-xl font-bold text-white font-serif mb-2">Entrar</h2>
              <p className="text-xs text-gray-500 mt-2 group-hover:text-gray-300 transition-colors">
                Junte-se a uma sessão existente via código.
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-[#0a0a0a] border-[#1f1f1f] hover:border-[#b91c1c] hover:bg-[#0f0f0f] transition-all duration-300 cursor-pointer group relative overflow-hidden h-full min-h-[12rem] shadow-lg"
            onClick={() => navigate('/character/new')}
          >
            <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <Droplet className="w-32 h-32 text-white" />
            </div>
            <CardContent className="p-6 flex flex-col justify-start h-full relative z-10">
              <div className="mb-4 p-3 bg-[#151515] w-fit rounded-lg border border-[#222] group-hover:border-[#b91c1c]/50 transition-colors">
                <FileText className="w-6 h-6 text-[#b91c1c]" />
              </div>
              <h2 className="text-xl font-bold text-white font-serif mb-2">Nova Ficha</h2>
              <p className="text-xs text-gray-500 mt-2 group-hover:text-gray-300 transition-colors">
                Forje um novo personagem.
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-[#0a0a0a] border-[#1f1f1f] hover:border-[#71717a] hover:bg-[#0f0f0f] transition-all duration-300 cursor-pointer group relative overflow-hidden h-full min-h-[12rem] shadow-lg"
            onClick={() => navigate('/character/load')}
          >
            <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <Hourglass className="w-32 h-32 text-white" />
            </div>
            <CardContent className="p-6 flex flex-col justify-start h-full relative z-10">
              <div className="mb-4 p-3 bg-[#151515] w-fit rounded-lg border border-[#222] group-hover:border-[#71717a]/50 transition-colors">
                <Upload className="w-6 h-6 text-[#71717a]" />
              </div>
              <h2 className="text-xl font-bold text-white font-serif mb-2">Carregar</h2>
              <p className="text-xs text-gray-500 mt-2 group-hover:text-gray-300 transition-colors">
                Acesse seu banco de dados de agentes.
              </p>
            </CardContent>
          </Card>

        </div>
      </div>

      {/* MODAL DE IDENTIFICAÇÃO */}
      <Dialog open={showNicknameModal} onOpenChange={setShowNicknameModal}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] w-[90vw] max-w-sm rounded-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white font-serif text-center">Identificação</DialogTitle>
            <DialogDescription className="text-gray-400 text-center">
              Escolha como deseja acessar o sistema.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            
            {/* Opção de Mudar Apelido */}
            <div className="space-y-2">
                <Label className="text-white text-xs">Seu Apelido</Label>
                <div className="flex gap-2">
                    <Input
                        placeholder="Ex: Mestre Supremo"
                        value={inputNickname}
                        onChange={(e) => setInputNickname(e.target.value)}
                        className="bg-[#0f0f0f] border-[#2a2a2a] text-white flex-1"
                    />
                    <Button onClick={handleLogin} className="bg-[#b91c1c] hover:bg-[#991b1b] text-white border border-[#b91c1c]">
                        {user ? 'Atualizar' : 'Salvar'}
                    </Button>
                </div>
            </div>

            <div className="relative py-2">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-[#333]"></span></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-[#1a1a1a] px-2 text-gray-500">Ou troque de conta</span></div>
            </div>

            {/* BOTÃO GOOGLE */}
            <Button 
                onClick={handleGoogleLogin} 
                className="w-full bg-white text-black hover:bg-gray-200 font-bold flex items-center justify-center gap-2 h-12 text-sm"
            >
                <GoogleIcon /> {isAuthenticated ? 'Trocar Conta Google' : 'Entrar com Google'}
            </Button>

            <p className="text-[10px] text-center text-gray-500 leading-tight mt-2">
                *O apelido é como os outros jogadores te verão no chat.<br/>
                Use Google para salvar suas fichas na nuvem.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* OUTROS MODAIS MANTIDOS */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}><DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] w-[90vw] rounded-lg"><DialogHeader><DialogTitle className="text-2xl text-white font-serif">Configurar Mesa</DialogTitle><DialogDescription>Personalize sua aparência como Mestre.</DialogDescription></DialogHeader><div className="space-y-6 mt-4"><div className="flex flex-col items-center gap-4"><div className="relative w-24 h-24 rounded-full border-2 border-[#eab308] shadow-[0_0_20px_rgba(234,179,8,0.3)] overflow-hidden bg-[#0a0a0a] flex items-center justify-center group">{hostAvatar ? (<img src={hostAvatar} alt="Preview" className="w-full h-full object-cover" />) : (<Users className="w-10 h-10 text-[#eab308]/50" />)}<label htmlFor="host-upload" className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"><Upload className="w-6 h-6 text-white" /></label></div><div className="w-full"><Input id="host-upload" type="file" accept="image/*" className="hidden" onChange={handleHostAvatarUpload} /><Button variant="outline" onClick={() => document.getElementById('host-upload').click()} className="bg-[#0f0f0f] border-[#2a2a2a] text-white text-xs w-full"><Upload className="w-3 h-3 mr-2" /> Escolher Arquivo</Button></div></div><Button onClick={handleConfirmCreateRoom} disabled={isLoading} className="w-full bg-[#eab308] hover:bg-[#ca8a04] text-black font-bold">{isLoading ? <Loader2 className="animate-spin mr-2" /> : null} Iniciar Sessão</Button></div></DialogContent></Dialog>
      <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}><DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] w-[90vw] rounded-lg"><DialogHeader><DialogTitle className="text-2xl text-white font-serif">Acessar Frequência</DialogTitle><DialogDescription>Digite o código criptografado da mesa.</DialogDescription></DialogHeader><div className="space-y-4 mt-4"><Input placeholder="000000" value={roomCode} onChange={(e) => setRoomCode(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleJoinConfirm()} maxLength={6} className="bg-[#0f0f0f] border-[#2a2a2a] text-white text-center text-3xl tracking-[0.5em] font-mono uppercase" /><Button onClick={handleJoinConfirm} disabled={isLoading} className="w-full bg-[#a855f7] hover:bg-[#9333ea] text-white">{isLoading ? <Loader2 className="animate-spin mr-2" /> : null} Sincronizar</Button></div></DialogContent></Dialog>
      <Dialog open={showCharacterSelect} onOpenChange={setShowCharacterSelect}><DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-2xl w-[95vw] rounded-lg h-[80vh] flex flex-col"><DialogHeader><DialogTitle className="text-2xl text-white font-serif">Selecionar Agente</DialogTitle><DialogDescription>Quem assumirá a missão?</DialogDescription></DialogHeader><div className="space-y-3 mt-4 overflow-y-auto flex-1 pr-2 custom-scrollbar">{characters.length === 0 ? (<div className="text-center py-12 flex flex-col items-center"><p className="text-gray-400 mb-4">Nenhum registro encontrado.</p><Button onClick={() => navigate('/character/new')} className="bg-[#b91c1c] hover:bg-[#991b1b] text-white">Criar Primeiro Agente</Button></div>) : (characters.map((char) => (<Card key={char.id} className="bg-[#0f0f0f] border-[#2a2a2a] hover:border-[#b91c1c] cursor-pointer transition-all group" onClick={() => handleCharacterSelect(char.id)}><CardContent className="p-4 flex items-center justify-between"><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center border border-[#333] group-hover:border-[#b91c1c] transition-colors overflow-hidden">{char.profilePicture ? (<img src={char.profilePicture} alt={char.name} className="w-full h-full object-cover" />) : (<span className="text-gray-400 group-hover:text-white font-bold">{char.name?.charAt(0).toUpperCase() || '?'}</span>)}</div><div><h3 className="text-lg font-bold text-white">{char.name || 'Desconhecido'}</h3><p className="text-xs text-gray-500 uppercase tracking-wider">{char.classId} • NEX {char.nex}%</p></div></div><div className="opacity-0 group-hover:opacity-100 transition-opacity text-[#b91c1c] text-sm font-bold">SELECIONAR &rarr;</div></CardContent></Card>)))}</div></DialogContent></Dialog>

      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
    </div>
  );
};

export default Lobby;