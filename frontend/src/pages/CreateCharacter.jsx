import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { CLASSES } from '../data/classes';
import { ORIGINS } from '../data/origins';
import { SKILLS } from '../data/skills';
import { 
  calculateDerivedStats, 
  calculateSkillModifier, 
  getRitualLimit, 
  getPowerLimit, 
  getPatentData, 
  PATENTS_DATA 
} from '../utils/calculations';
import { 
  ArrowLeft, Image as ImageIcon, Upload, MoveVertical, MoveHorizontal, ZoomIn, 
  User, Activity, Brain, Zap, Backpack, Book, Star, BadgeCheck, CreditCard
} from 'lucide-react';
import { toast } from 'sonner';
import InventoryTab from '../components/InventoryTab';
import RitualsTab from '../components/RitualsTab';
import PowersTab from '../components/PowersTab';
import ClassAbilitiesTab from '../components/ClassAbilitiesTab';
import LevelUpModal from '../components/LevelUpModal';

const TRAILS = {
    combatente: ['Aniquilador', 'Comandante de Campo', 'Guerreiro', 'Operações Especiais', 'Tropa de Choque'],
    especialista: ['Atirador de Elite', 'Infiltrador', 'Médico de Campo', 'Negociador', 'Técnico'],
    ocultista: ['Conduíte', 'Flagelador', 'Graduado', 'Intuitivo', 'Lâmina Paranormal']
};

const TRAIL_DESCRIPTIONS = {
    'aniquilador': 'Foca em uma arma favorita, aumentando drasticamente sua letalidade e crítico.',
    'comandante de campo': 'Lidera a equipe, concedendo bônus táticos e ações extras aos aliados.',
    'guerreiro': 'Mestre do combate corpo a corpo, focado em manobras, bloqueios e contra-ataques.',
    'operações especiais': 'Especialista em táticas de guerrilha, iniciativa, movimento e ataques múltiplos.',
    'tropa de choque': 'A muralha do time. Focado em absorver dano, aumentar PV e proteger aliados.',
    'atirador de elite': 'Mestre em armas de longo alcance. Ignora camuflagem e causa dano massivo à distância.',
    'infiltrador': 'Especialista em furtividade e emboscadas. Causa dano extra em alvos desprevenidos.',
    'médico de campo': 'O suporte vital. Cura aliados em combate e remove condições negativas.',
    'negociador': 'Domina o campo social. Pode controlar inimigos e conseguir informações com lábia.',
    'técnico': 'Mestre do improviso e inventário. Carrega mais itens e usa explosivos com eficiência.',
    'conduíte': 'Amplifica o poder dos rituais. Aumenta alcance, área e pode acelerar a conjuração.',
    'flagelador': 'Usa a própria dor como combustível. Pode gastar PV no lugar de PE para rituais.',
    'graduado': 'O estudioso supremo. Aprende muito mais rituais e utiliza grimórios para conjurar.',
    'intuitivo': 'Mente blindada. Tem grande resistência a dano mental e testes de vontade.',
    'lâmina paranormal': 'Combina armas com rituais. Pode atacar usando Ocultismo e encantar sua arma.'
};

const CreateCharacter = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { saveCharacter, loadCharacter } = useGame();

  const [character, setCharacter] = useState({
    id: null,
    name: '',
    classId: 'combatente',
    trail: '', 
    originId: 'investigador',
    nex: 5,
    attributes: { agi: 1, for: 1, int: 1, pre: 1, vig: 1 },
    trainedSkills: {},
    inventory: [],
    rituals: [],
    powers: [], 
    conditions: [],
    profilePicture: '',
    avatarPositionY: 20,
    avatarPositionX: 50,
    avatarScale: 1,
    patent: null,
    affinity: '' // Adicionado para suporte à afinidade
  });

  const [availablePoints, setAvailablePoints] = useState(4); 
  const [showLevelUp, setShowLevelUp] = useState(false);

  // --- CÁLCULOS PRÉVIOS ---
  const derivedStats = calculateDerivedStats(character);
  const currentClass = CLASSES[character.classId];
  const currentOrigin = ORIGINS[character.originId];
  
  // Agora usamos a função inteligente que considera a Perícia Profissão no cálculo
  const patentData = getPatentData ? getPatentData(character) : { name: 'Recruta', credit: 'Baixo', limits: {} };

  // Cálculo do Limite de Perícias (TRAVA)
  const getSkillLimitCalc = () => {
      const int = character.attributes.int;
      if (character.classId === 'combatente') return 5 + int;
      if (character.classId === 'especialista') return 9 + int;
      if (character.classId === 'ocultista') return 7 + int;
      return 2; 
  };
  const skillLimit = getSkillLimitCalc();
  const currentSkillsCount = Object.values(character.trainedSkills || {}).filter(val => val).length;
  
  const ritualLimit = getRitualLimit ? getRitualLimit(character) : 0;
  
  // --- RESTAURAÇÃO: Contador de Poderes ---
  const maxPowers = Math.floor((character.nex || 5) / 15);
  const currentPowerCount = (character.powers || []).length;

  // --- LÓGICA DE CLIQUE NA PERÍCIA (CORRIGIDA PARA FORÇAR ATUALIZAÇÃO) ---
  const handleSkillToggle = (skillId) => {
    const currentDegree = character.trainedSkills[skillId];
    const nex = character.nex;

    // 1. ADICIONAR (Verifica Limite)
    if (!currentDegree) {
        if (currentSkillsCount >= skillLimit) {
            toast.error(`Limite de perícias atingido! (${skillLimit})`, { duration: 2000 });
            return;
        }
    }

    // 2. CICLO INTELIGENTE
    let nextDegree = null;
    if (!currentDegree) {
        nextDegree = 'Treinado';
    } else if (currentDegree === 'Treinado') {
        // Se tentar virar Veterano sem NEX, remove a perícia
        if (nex >= 35) nextDegree = 'Veterano';
        else nextDegree = null; // Remove
    } else if (currentDegree === 'Veterano') {
        // Se tentar virar Expert sem NEX, remove a perícia
        if (nex >= 70) nextDegree = 'Expert';
        else nextDegree = null; // Remove
    } else {
        // Expert -> Remove
        nextDegree = null;
    }

    // 3. ATUALIZA O ESTADO
    setCharacter(prev => {
      const newSkills = { ...prev.trainedSkills };
      
      if (nextDegree) {
          // Adiciona ou Atualiza
          newSkills[skillId] = nextDegree;
      } else {
          // IMPORTANTE: Definimos como null em vez de delete
          // Isso força o banco de dados a sobrescrever o valor antigo com nulo
          newSkills[skillId] = null;
      }
      
      return { ...prev, trainedSkills: newSkills };
    });
  };

  useEffect(() => {
    if (id && id !== 'new') {
      loadCharacter(id).then((data) => {
        if (data) {
            let formattedSkills = data.trainedSkills;
            if (Array.isArray(data.trainedSkills)) {
                formattedSkills = {};
                data.trainedSkills.forEach(s => formattedSkills[s] = 'Treinado');
            }
            setCharacter({ 
                ...data,
                id: id,
                trainedSkills: formattedSkills || {}, 
                powers: data.powers || [],
                avatarScale: data.avatarScale || 1,
                avatarPositionX: data.avatarPositionX || 50,
                trail: data.trail || '',
                affinity: data.affinity || ''
            });
        }
      });
    } else if (id === 'new') {
        applyOriginBonuses('investigador', null);
    }
  }, [id]);

  const applyOriginBonuses = (newOriginId, oldOriginId) => {
    setCharacter(prev => {
        let newSkills = { ...prev.trainedSkills };
        
        // Remove bônus da origem antiga (setando para null para apagar do banco)
        if (oldOriginId && ORIGINS[oldOriginId]) {
            const oldOrigin = ORIGINS[oldOriginId];
            if (oldOrigin.bonusSkills) {
                oldOrigin.bonusSkills.forEach(skillName => {
                    const skillId = Object.keys(SKILLS).find(key => SKILLS[key].name === skillName);
                    if (skillId && newSkills[skillId] === 'Treinado') {
                        newSkills[skillId] = null;
                    }
                });
            }
        }
        
        // Adiciona bônus da nova origem
        if (newOriginId && ORIGINS[newOriginId]) {
            const newOrigin = ORIGINS[newOriginId];
            if (newOrigin.bonusSkills) {
                newOrigin.bonusSkills.forEach(skillName => {
                    const skillId = Object.keys(SKILLS).find(key => SKILLS[key].name === skillName);
                    // Só adiciona se não tiver (evita sobrescrever Veterano/Expert)
                    if (skillId && !newSkills[skillId]) {
                        newSkills[skillId] = 'Treinado';
                    }
                });
            }
        }
        return { ...prev, originId: newOriginId, trainedSkills: newSkills };
    });
  };

  const handleOriginChange = (val) => {
      const oldOrigin = character.originId;
      applyOriginBonuses(val, oldOrigin);
  };

  // --- CORREÇÃO: CÁLCULO DINÂMICO DE PONTOS POR NEX ---
  useEffect(() => {
    const currentTotal = Object.values(character.attributes).reduce((sum, val) => sum + val, 0);
    
    // Regra: 5 Base + 4 Criação + 1 a cada marco (20%, 50%, 80%, 95%)
    let maxPoints = 9; // Base (5) + Inicial (4)
    if (character.nex >= 20) maxPoints += 1;
    if (character.nex >= 50) maxPoints += 1;
    if (character.nex >= 80) maxPoints += 1;
    if (character.nex >= 95) maxPoints += 1;

    setAvailablePoints(maxPoints - currentTotal); 
  }, [character.attributes, character.nex]); // Adicionado dependência character.nex

  const handleAttributeChange = (attr, value) => {
    const newValue = Math.max(0, Math.min(5, value)); 
    setCharacter(prev => ({
      ...prev,
      attributes: { ...prev.attributes, [attr]: newValue }
    }));
  };

  const handleNexChange = (val) => {
      const newNex = parseInt(val);
      if (newNex > character.nex) {
          setShowLevelUp(true); 
      }
      setCharacter({ ...character, nex: newNex });
  };

  // --- CORREÇÃO AQUI: PROCESSANDO COMO PNG ---
  const processImage = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                
                // MUDANÇA CRÍTICA: Reduzimos de 800 para 300
                // Isso garante que o PNG fique leve o suficiente para o Firestore
                // sem perder a transparência.
                const MAX_WIDTH = 300; 
                
                const scaleSize = MAX_WIDTH / img.width;
                const width = (img.width > MAX_WIDTH) ? MAX_WIDTH : img.width;
                const height = (img.width > MAX_WIDTH) ? img.height * scaleSize : img.height;

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, width, height); // Garante transparência
                ctx.drawImage(img, 0, 0, width, height);
                
                // Mantém PNG para fundo transparente
                const dataUrl = canvas.toDataURL('image/png');
                
                // Verificação de segurança no console
                console.log("Tamanho da imagem:", Math.round(dataUrl.length / 1024), "KB");
                
                resolve(dataUrl);
            };
            img.onerror = (err) => reject(err);
        };
        reader.onerror = (err) => reject(err);
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        toast.error("Por favor, selecione uma imagem.");
        return;
    }

    try {
      const compressedImage = await processImage(file);
      setCharacter(prev => ({ ...prev, profilePicture: compressedImage }));
      toast.success("Imagem processada com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao processar imagem.");
    }
  };

  // --- FUNÇÃO DE SALVAR CORRIGIDA ---
  const handleSave = async () => {
    if (!character.name.trim()) {
      toast.error('Digite um nome');
      return;
    }

    const characterToSave = { ...character };
    
    if (id && id !== 'new' && !characterToSave.id) {
        characterToSave.id = id;
    }

    try {
      await saveCharacter(characterToSave);
      toast.success('Ficha salva com sucesso!');
      navigate('/');
    } catch (error) {
      console.error(error);
      toast.error('Erro ao salvar ficha.');
    }
  };

  const getSkillColor = (degree) => {
      if (degree === 'Expert') return 'border-red-600 bg-red-900/20';
      if (degree === 'Veterano') return 'border-orange-500 bg-orange-900/20';
      if (degree === 'Treinado') return 'border-yellow-500 bg-yellow-900/20';
      return 'border-[#2a2a2a] bg-[#0f0f0f] hover:border-[#3a3a3a]';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0f0f] to-[#0f0a0a] p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-6 text-gray-400 hover:text-white">
          <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Lobby
        </Button>

        <Card className="bg-[#1a1a1a]/90 backdrop-blur-md border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-3xl text-white" style={{ fontFamily: 'EB Garamond, serif' }}>
              {id === 'new' ? 'Criar Ficha' : 'Editar Ficha'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basic" className="w-full">
              
              {/* --- LISTA DE ABAS --- */}
              <TabsList className="flex w-full overflow-x-auto bg-[#0f0f0f] p-2 border-b border-[#2a2a2a] scrollbar-hide gap-2 justify-start">
                <TabsTrigger value="basic" className="shrink-0 flex items-center gap-2 data-[state=active]:bg-[#b91c1c] data-[state=active]:text-white text-gray-400 px-4 py-2 rounded-md transition-colors group">
                    <User size={18} /> <span className="hidden md:inline group-data-[state=active]:inline text-xs md:text-sm font-bold">Básico</span>
                </TabsTrigger>
                <TabsTrigger value="attributes" className="shrink-0 flex items-center gap-2 data-[state=active]:bg-[#b91c1c] data-[state=active]:text-white text-gray-400 px-4 py-2 rounded-md transition-colors group">
                    <Activity size={18} /> <span className="hidden md:inline group-data-[state=active]:inline text-xs md:text-sm font-bold">Atributos</span>
                </TabsTrigger>
                <TabsTrigger value="class_abilities" className="shrink-0 flex items-center gap-2 data-[state=active]:bg-[#b91c1c] data-[state=active]:text-white text-gray-400 px-4 py-2 rounded-md transition-colors group">
                    <Star size={18} /> <span className="hidden md:inline group-data-[state=active]:inline text-xs md:text-sm font-bold">Habilidades</span>
                </TabsTrigger>
                <TabsTrigger value="skills" className="shrink-0 flex items-center gap-2 data-[state=active]:bg-[#b91c1c] data-[state=active]:text-white text-gray-400 px-4 py-2 rounded-md transition-colors group">
                    <Brain size={18} /> <span className="hidden md:inline group-data-[state=active]:inline text-xs md:text-sm font-bold">Perícias</span>
                </TabsTrigger>
                <TabsTrigger value="powers" className="shrink-0 flex items-center gap-2 data-[state=active]:bg-[#b91c1c] data-[state=active]:text-white text-gray-400 px-4 py-2 rounded-md transition-colors group">
                    <Zap size={18} /> <span className="hidden md:inline group-data-[state=active]:inline text-xs md:text-sm font-bold">Poderes</span>
                </TabsTrigger>
                <TabsTrigger value="inventory" className="shrink-0 flex items-center gap-2 data-[state=active]:bg-[#b91c1c] data-[state=active]:text-white text-gray-400 px-4 py-2 rounded-md transition-colors group">
                    <Backpack size={18} /> <span className="hidden md:inline group-data-[state=active]:inline text-xs md:text-sm font-bold">Inventário</span>
                </TabsTrigger>
                <TabsTrigger value="rituals" className="shrink-0 flex items-center gap-2 data-[state=active]:bg-[#b91c1c] data-[state=active]:text-white text-gray-400 px-4 py-2 rounded-md transition-colors group">
                    <Book size={18} /> <span className="hidden md:inline group-data-[state=active]:inline text-xs md:text-sm font-bold">Rituais</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-6 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex flex-col items-center space-y-4">
                        <div className="w-40 h-40 rounded-full border-4 border-[#2a2a2a] overflow-hidden bg-[#0a0a0a] relative group shadow-xl">
                            {character.profilePicture ? (
                                <img 
                                    src={character.profilePicture} 
                                    alt="Preview" 
                                    className="w-full h-full object-cover" 
                                    style={{ 
                                        objectPosition: `${character.avatarPositionX || 50}% ${character.avatarPositionY || 20}%`,
                                        transform: `scale(${character.avatarScale || 1})`,
                                        transformOrigin: 'center'
                                    }} 
                                    onError={(e) => e.target.style.display='none'} 
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-700"><ImageIcon className="w-12 h-12" /></div>
                            )}
                            <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"><Upload className="w-8 h-8 text-white" /></label>
                        </div>
                        <div className="w-full space-y-3">
                            <div className="text-[10px] text-center text-gray-500 mb-1">
                                Para tokens transparentes, use PNG ou WEBP.
                            </div>
                            <div>
                                <Input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                <Button variant="outline" onClick={() => document.getElementById('avatar-upload').click()} className="bg-[#0f0f0f] border-[#2a2a2a] text-white text-xs w-full">
                                    <Upload className="w-3 h-3 mr-2" /> Escolher Arquivo
                                </Button>
                            </div>
                            
                            {character.profilePicture && (
                                <div className="space-y-2 bg-[#0f0f0f] p-3 rounded border border-[#2a2a2a]">
                                    <div>
                                        <div className="flex justify-between text-xs text-gray-400 mb-1"><span className="flex items-center gap-1"><MoveHorizontal size={10} /> Posição X</span><span>{character.avatarPositionX || 50}%</span></div>
                                        <input type="range" min="0" max="100" value={character.avatarPositionX || 50} onChange={(e) => setCharacter({...character, avatarPositionX: Number(e.target.value)})} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#b91c1c]" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs text-gray-400 mb-1"><span className="flex items-center gap-1"><MoveVertical size={10} /> Posição Y</span><span>{character.avatarPositionY || 20}%</span></div>
                                        <input type="range" min="0" max="100" value={character.avatarPositionY || 20} onChange={(e) => setCharacter({...character, avatarPositionY: Number(e.target.value)})} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#b91c1c]" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs text-gray-400 mb-1"><span className="flex items-center gap-1"><ZoomIn size={10} /> Zoom</span><span>{character.avatarScale || 1}x</span></div>
                                        <input type="range" min="1" max="3" step="0.1" value={character.avatarScale || 1} onChange={(e) => setCharacter({...character, avatarScale: Number(e.target.value)})} className="w-full h-1 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#b91c1c]" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        <div className="space-y-2"><Label className="text-white">Nome</Label><Input value={character.name} onChange={(e) => setCharacter({ ...character, name: e.target.value })} className="bg-[#0f0f0f] border-[#2a2a2a] text-white" placeholder="Nome do Agente" /></div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-white">Classe</Label>
                                <Select value={character.classId} onValueChange={(val) => setCharacter({ ...character, classId: val, trail: '' })}>
                                    <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                                    <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">{CLASSES && Object.values(CLASSES)?.map(cls => (<SelectItem key={cls.id} value={cls.id} className="text-white">{cls.name}</SelectItem>))}</SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-white">Trilha (NEX 10%+)</Label>
                                <Select value={character.trail} onValueChange={(val) => setCharacter({ ...character, trail: val })} disabled={character.nex < 10}>
                                    <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue placeholder={character.nex < 10 ? "Disponível em NEX 10%" : "Selecione..."} /></SelectTrigger>
                                    <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                                        {TRAILS[character.classId]?.map(t => (<SelectItem key={t.toLowerCase()} value={t.toLowerCase()} className="text-white">{t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-white">Origem</Label>
                                <Select value={character.originId} onValueChange={handleOriginChange}>
                                    <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                                    <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a] max-h-80 overflow-auto">{ORIGINS && Object.values(ORIGINS)?.map(origin => (<SelectItem key={origin.id} value={origin.id} className="text-white">{origin.name}</SelectItem>))}</SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-white">NEX %</Label>
                                <Select value={character.nex.toString()} onValueChange={handleNexChange}>
                                    <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue /></SelectTrigger>
                                    <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">{[5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99].map(val => (<SelectItem key={val} value={val.toString()} className="text-white">{val}%</SelectItem>))}</SelectContent>
                                </Select>
                            </div>
                            
                            {/* --- NOVO: SELETOR DE AFINIDADE (SÓ APARECE EM 50%+) --- */}
                            {character.nex >= 50 && (
                                <div className="space-y-2 animate-in fade-in zoom-in duration-300">
                                    <Label className="text-[#a855f7] font-bold flex items-center gap-2">
                                        <Zap size={14} /> Afinidade Elemental
                                    </Label>
                                    <Select 
                                        value={character.affinity || ''} 
                                        onValueChange={(val) => setCharacter({ ...character, affinity: val })}
                                    >
                                        <SelectTrigger className="bg-[#1a0f0f] border-[#a855f7]/50 text-[#a855f7]">
                                            <SelectValue placeholder="Escolha um Elemento..." />
                                        </SelectTrigger>
                                        <SelectContent className="bg-[#1a1a1a] border-[#a855f7]/30">
                                            <SelectItem value="Sangue" className="text-red-500 font-bold">Sangue (Sentimento)</SelectItem>
                                            <SelectItem value="Morte" className="text-zinc-400 font-bold">Morte (Tempo)</SelectItem>
                                            <SelectItem value="Conhecimento" className="text-amber-500 font-bold">Conhecimento (Saber)</SelectItem>
                                            <SelectItem value="Energia" className="text-purple-500 font-bold">Energia (Caos)</SelectItem>
                                            <SelectItem value="Medo" className="text-white font-bold">Medo (O Impossível)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <p className="text-[10px] text-gray-400">
                                        Desbloqueia efeitos de afinidade em poderes e rituais.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="space-y-3 mt-4">
                            <div className="bg-[#0f0f0f] border border-[#facc15]/30 rounded p-3 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <BadgeCheck className="text-[#facc15] w-5 h-5" />
                                    <div>
                                        <p className="text-[10px] text-gray-400 uppercase font-bold">Patente</p>
                                        <p className="text-white font-bold leading-none">{patentData.name}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] text-gray-400 flex gap-2">
                                        <span>CAT I: {patentData.limits.I}</span>
                                        <span>CAT II: {patentData.limits.II}</span>
                                        <span>CAT III: {patentData.limits.III}</span>
                                        <span>CAT IV: {patentData.limits.IV}</span>
                                    </div>
                                    <p className="text-[#facc15] text-xs mt-1 font-bold flex items-center justify-end gap-1">
                                        <CreditCard size={10} /> Crédito: {patentData.credit}
                                    </p>
                                </div>
                            </div>

                            {currentClass && (
                                <div className="bg-[#0f0f0f] p-3 rounded border border-[#2a2a2a] text-xs text-gray-400">
                                    <p className="font-bold text-[#3b82f6] mb-1 uppercase">Classe: {currentClass.name}</p>
                                    <p className="italic mb-2">{currentClass.description}</p>
                                    <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                                        <span className="bg-[#b91c1c]/10 text-[#b91c1c] border border-[#b91c1c]/20 rounded px-1">PV: {currentClass.pvFormula(5, 0)-20}+VIG</span>
                                        <span className="bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 rounded px-1">PE: {currentClass.peFormula(5, 0)-2}+PRE</span>
                                        <span className="bg-[#facc15]/10 text-[#facc15] border border-[#facc15]/20 rounded px-1">SAN: {currentClass.sanFormula(5)}</span>
                                    </div>
                                </div>
                            )}
                            {character.trail && (
                                <div className="bg-[#0f0f0f] p-3 rounded border border-[#2a2a2a] text-xs text-gray-400">
                                    <p className="font-bold text-[#10b981] mb-1 uppercase">Trilha: {character.trail}</p>
                                    <p className="italic">{TRAIL_DESCRIPTIONS[character.trail.toLowerCase()] || "Especialista na área."}</p>
                                </div>
                            )}
                            {currentOrigin && (
                                <div className="bg-[#0f0f0f] p-3 rounded border border-[#2a2a2a] text-xs text-gray-400">
                                    <p className="text-[#eab308] font-bold mb-1 uppercase">Origem: {currentOrigin.name}</p>
                                    <p className="italic mb-2">{currentOrigin.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {currentOrigin.bonusSkills?.map(skill => <span key={skill} className="bg-[#2a2a2a] px-1.5 py-0.5 rounded border border-[#333] text-white">{skill}</span>)}
                                    </div>
                                    {currentOrigin.powerName && <p><span className="font-bold text-[#a855f7]">{currentOrigin.powerName}:</span> {currentOrigin.powerDescription}</p>}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 border-t border-[#2a2a2a] pt-6">
                  <Card className="bg-[#0f0f0f] border-[#b91c1c]"><CardContent className="p-4 text-center"><p className="text-sm text-gray-400">PV</p><p className="text-3xl font-bold text-[#b91c1c]">{derivedStats.pv}</p></CardContent></Card>
                  <Card className="bg-[#0f0f0f] border-[#3b82f6]"><CardContent className="p-4 text-center"><p className="text-sm text-gray-400">PE</p><p className="text-3xl font-bold text-[#3b82f6]">{derivedStats.pe}</p></CardContent></Card>
                  <Card className="bg-[#0f0f0f] border-[#facc15]"><CardContent className="p-4 text-center"><p className="text-sm text-gray-400">SAN</p><p className="text-3xl font-bold text-[#facc15]">{derivedStats.san}</p></CardContent></Card>
                  <Card className="bg-[#0f0f0f] border-[#10b981]"><CardContent className="p-4 text-center"><p className="text-sm text-gray-400">Defesa</p><p className="text-3xl font-bold text-[#10b981]">{derivedStats.defense}</p></CardContent></Card>
                </div>
              </TabsContent>

              <TabsContent value="attributes" className="mt-6">
                <div className="space-y-4">
                  <p className="text-white text-sm">Pontos disponíveis: <span className="text-[#facc15] font-bold text-lg">{availablePoints}</span></p>
                  {['agi', 'for', 'int', 'pre', 'vig'].map(attr => (
                    <div key={attr} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg border border-[#2a2a2a]">
                      <div><p className="text-white font-bold text-lg">{attr.toUpperCase()}</p></div>
                      <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm" onClick={() => handleAttributeChange(attr, character.attributes[attr] - 1)} disabled={character.attributes[attr] <= 0} className="bg-[#1a1a1a] border-[#2a2a2a] text-white hover:bg-[#2a2a2a]">-</Button>
                        <span className="text-2xl font-bold text-[#b91c1c] w-8 text-center">{character.attributes[attr]}</span>
                        <Button variant="outline" size="sm" onClick={() => handleAttributeChange(attr, character.attributes[attr] + 1)} disabled={character.attributes[attr] >= 5 || availablePoints <= 0} className="bg-[#1a1a1a] border-[#2a2a2a] text-white hover:bg-[#2a2a2a]">+</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="class_abilities" className="mt-6">
                  {/* --- CONTADOR RESTAURADO PARA HABILIDADES --- */}
                  <div className="flex items-center justify-between bg-[#0f0f0f] p-3 rounded border border-[#333] mb-4">
                      <span className="text-sm text-gray-400 font-bold">Poderes Escolhidos (Limite: NEX/15)</span>
                      <span className={`font-bold text-lg ${currentPowerCount > maxPowers ? 'text-red-500 animate-pulse' : 'text-[#facc15]'}`}>
                          {currentPowerCount} / {maxPowers}
                      </span>
                  </div>
                  <ClassAbilitiesTab character={character} onUpdate={setCharacter} readOnly={false} />
              </TabsContent>

              <TabsContent value="skills" className="mt-6">
                <div className={`mb-4 p-3 border rounded text-sm ${currentSkillsCount > skillLimit ? 'bg-red-900/20 border-red-800' : 'bg-[#0f0f0f] border-[#2a2a2a]'}`}>
                    <span className={`font-bold ${currentSkillsCount > skillLimit ? 'text-red-400' : 'text-white'}`}>
                        Perícias Treinadas: {currentSkillsCount} / {skillLimit}
                    </span>
                    <span className="text-gray-500 text-xs ml-2">(Classe + INT + Origem)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.values(SKILLS).map(skill => {
                    const degree = character.trainedSkills[skill.id]; 
                    const result = calculateSkillModifier(skill.id, character.attributes, character.trainedSkills);
                    return (
                      <Card 
                          key={skill.id} 
                          className={`cursor-pointer transition-all border touch-manipulation ${getSkillColor(degree)}`} 
                          onClick={() => handleSkillToggle(skill.id)}
                      >
                        <CardContent className="p-4 flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div>
                                <p className="text-white font-semibold">{skill.name}</p>
                                <p className="text-xs text-gray-400">
                                {skill.attribute.toUpperCase()} {degree && <span className="ml-2 text-[#facc15] font-bold uppercase">[{degree}]</span>}
                                </p>
                            </div>
                            <div className="text-right"><p className="text-lg font-bold text-[#facc15]">+{result.bonus}</p><p className="text-xs text-gray-500">{result.dice}d20</p></div>
                          </div>
                          <div className="border-t border-white/10 pt-2 mt-1"><p className="text-xs text-gray-500 italic">{skill.description}</p></div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="powers" className="mt-6">
                  {/* --- CONTADOR RESTAURADO PARA PODERES --- */}
                  <div className="flex items-center justify-between bg-[#0f0f0f] p-3 rounded border border-[#333] mb-4">
                      <span className="text-sm text-gray-400 font-bold">Poderes Escolhidos (Limite: NEX/15)</span>
                      <span className={`font-bold text-lg ${currentPowerCount > maxPowers ? 'text-red-500 animate-pulse' : 'text-[#facc15]'}`}>
                          {currentPowerCount} / {maxPowers}
                      </span>
                  </div>
                  <PowersTab character={character} onUpdate={setCharacter} readOnly={false} />
              </TabsContent>

              <TabsContent value="inventory" className="mt-6"><InventoryTab character={character} onUpdate={setCharacter} readOnly={false} /></TabsContent>
              
              <TabsContent value="rituals" className="mt-6">
                  {character.classId === 'ocultista' && (
                    <div className={`mb-4 p-3 border rounded text-sm ${character.rituals.length > ritualLimit ? 'bg-red-900/20 border-red-800' : 'bg-[#0f0f0f] border-[#2a2a2a]'}`}>
                        <span className={`font-bold ${character.rituals.length > ritualLimit ? 'text-red-400' : 'text-white'}`}>
                            Rituais Conhecidos: {character.rituals.length} / {ritualLimit}
                        </span>
                        <span className="text-gray-500 text-xs ml-2">(Considerando NEX, Classe e Trilha)</span>
                    </div>
                  )}
                  <RitualsTab character={character} onUpdate={setCharacter} readOnly={false} />
              </TabsContent>
            </Tabs>

            <div className="mt-8 flex justify-end gap-4">
              <Button variant="outline" onClick={() => navigate('/')} className="bg-[#0f0f0f] border-[#2a2a2a] text-white hover:bg-[#1a1a1a]">Cancelar</Button>
              <Button onClick={handleSave} className="bg-[#b91c1c] hover:bg-[#991b1b] text-white">Salvar Ficha</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <LevelUpModal 
        isOpen={showLevelUp} 
        onClose={() => setShowLevelUp(false)} 
        character={character}
        onUpdate={(updatedChar) => setCharacter(updatedChar)}
      />
    </div>
  );
};

export default CreateCharacter;