import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { CREATURES as OFFICIAL_CREATURES } from '../data/creatures'; 
import { Skull, PlusCircle, Shield, Heart, Image as ImageIcon, Save, ArrowLeft, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { db } from '../services/firebase';
import { collection, addDoc, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';

const ELEMENTS = ['Sangue', 'Morte', 'Conhecimento', 'Energia', 'Medo'];

// --- ATUALIZADO: Compressor Inteligente (Agora suporta PNG Transparente!) ---
const compressImage = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
            const img = new Image();
            img.src = e.target.result;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                
                // Redimensiona para max 300px (Suficiente para token)
                const maxWidth = 300; 
                const scale = maxWidth / img.width;
                const width = (img.width > maxWidth) ? maxWidth : img.width;
                const height = (img.width > maxWidth) ? img.height * scale : img.height;

                canvas.width = width;
                canvas.height = height;

                // REMOVIDO: O preenchimento branco que matava a transparência.
                // O canvas já inicia transparente por padrão.
                
                // Desenha a imagem mantendo a transparência original
                ctx.drawImage(img, 0, 0, width, height);
                
                // ALTERADO: Exporta como PNG para manter o fundo transparente.
                // (PNG fica um pouco mais pesado que JPEG, mas como redimensionamos para 300px,
                // ainda fica bem abaixo do limite de 1MB do banco).
                resolve(canvas.toDataURL('image/png'));
            };
            img.onerror = (err) => reject(err);
        };
        reader.onerror = (err) => reject(err);
    });
};

const BestiaryModal = ({ isOpen, onClose, onSummon }) => {
  const { user } = useAuth(); 
  const [view, setView] = useState('list'); 
  const [customImage, setCustomImage] = useState(''); 
  
  const [customCreatures, setCustomCreatures] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const [newMob, setNewMob] = useState({
    name: '',
    element: 'Sangue',
    vd: 20,
    size: 'Médio',
    stats: { pv: 10, defense: 10, agi: 1, for: 1, int: 1, pre: 1, vig: 1 },
    attacks: [{ name: 'Ataque Básico', test: '2d20+5', damage: '1d6+2 impacto' }],
    description: '',
    image: '' 
  });

  useEffect(() => {
    if (!user) return;
    const loadCustom = async () => {
        try {
            const q = query(collection(db, 'custom_creatures'), where('ownerUid', '==', user.uid));
            const snapshot = await getDocs(q);
            const loaded = snapshot.docs.map(d => ({ id: d.id, ...d.data(), isCustom: true }));
            setCustomCreatures(loaded);
        } catch (e) {
            console.error("Erro ao carregar custom creatures:", e);
        }
    };
    if (isOpen) loadCustom();
  }, [user, isOpen, view]);

  const getElementColor = (element) => {
    const el = element ? element.toLowerCase() : 'medo';
    switch(el) {
      case 'sangue': return 'text-red-600 border-red-900/30 bg-red-950/10';
      case 'morte': return 'text-zinc-400 border-zinc-800 bg-zinc-950/30';
      case 'energia': return 'text-purple-500 border-purple-900/30 bg-purple-950/10';
      case 'conhecimento': return 'text-amber-500 border-amber-900/30 bg-amber-950/10';
      default: return 'text-gray-400 border-gray-800 bg-gray-900/30';
    }
  };

  const handleCreate = async () => {
      if (!newMob.name) return toast.error("Dê um nome à criatura");
      try {
          await addDoc(collection(db, 'custom_creatures'), {
              ...newMob,
              ownerUid: user.uid
          });
          toast.success("Criatura salva no seu Bestiário!");
          setView('list');
          setNewMob({
            name: '',
            element: 'Sangue',
            vd: 20,
            size: 'Médio',
            stats: { pv: 10, defense: 10, agi: 1, for: 1, int: 1, pre: 1, vig: 1 },
            attacks: [{ name: 'Ataque Básico', test: '2d20+5', damage: '1d6+2 impacto' }],
            description: '',
            image: ''
          });
      } catch (error) {
          console.error(error);
          toast.error("Erro ao salvar criatura");
      }
  };

  const handleDelete = async (id) => {
      if(!window.confirm("Apagar esta criatura para sempre?")) return;
      try {
          await deleteDoc(doc(db, 'custom_creatures', id));
          setCustomCreatures(prev => prev.filter(c => c.id !== id));
          toast.success("Criatura apagada.");
      } catch (error) { toast.error("Erro ao apagar"); }
  };

  const handleNewMobImage = async (e) => {
      const file = e.target.files[0];
      if (file) {
          try {
            const compressed = await compressImage(file);
            setNewMob({ ...newMob, image: compressed });
            toast.success("Imagem processada!");
          } catch(e) {
            toast.error("Erro na imagem.");
          }
      }
  };

  const handleTempImage = async (e) => {
      const file = e.target.files[0];
      if (file) {
          try {
            const compressed = await compressImage(file);
            setCustomImage(compressed);
            toast.success("Imagem pronta!");
          } catch(e) {
            toast.error("Erro na imagem.");
          }
      }
  };

  const addAttack = () => setNewMob({...newMob, attacks: [...newMob.attacks, { name: 'Novo Ataque', test: '2d20+5', damage: '1d8 impacto' }]});
  const updateAttack = (idx, field, val) => {
      const newAttacks = [...newMob.attacks];
      newAttacks[idx][field] = val;
      setNewMob({...newMob, attacks: newAttacks});
  };
  const removeAttack = (idx) => {
      const newAttacks = newMob.attacks.filter((_, i) => i !== idx);
      setNewMob({...newMob, attacks: newAttacks});
  };

  const officialList = OFFICIAL_CREATURES || [];
  
  const allCreatures = [...customCreatures, ...officialList].filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (c.element && c.element.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-4xl h-[90vh] flex flex-col p-0">
        
        <DialogHeader className="p-4 border-b border-[#2a2a2a] bg-[#0f0f0f] flex flex-row justify-between items-center">
          <DialogTitle className="text-2xl text-white font-serif flex items-center gap-2">
            <Skull className="w-6 h-6 text-white" />
            {view === 'list' ? 'Bestiário & Ameaças' : 'Criar Nova Ameaça'}
          </DialogTitle>
          {view === 'list' ? (
              <Button onClick={() => setView('create')} className="bg-[#b91c1c] text-white hover:bg-[#991b1b]">
                  <PlusCircle className="w-4 h-4 mr-2" /> Criar Monstro
              </Button>
          ) : (
              <Button variant="ghost" onClick={() => setView('list')} className="text-gray-400 hover:text-white">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Voltar para Lista
              </Button>
          )}
        </DialogHeader>

        {view === 'list' && (
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="p-4 bg-[#151515] border-b border-[#2a2a2a] flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <Input 
                            placeholder="Buscar por nome ou elemento..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-[#0f0f0f] border-[#333] text-white"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded bg-[#0f0f0f] border border-[#333] overflow-hidden flex items-center justify-center relative">
                            {customImage ? <img src={customImage} className="w-full h-full object-cover" alt="Custom"/> : <ImageIcon size={20} className="text-gray-600"/>}
                        </div>
                        <div className="flex flex-col">
                            <label className="text-[10px] text-gray-400 uppercase font-bold cursor-pointer hover:text-white">
                                Imagem p/ Invocação
                                <input type="file" className="hidden" accept="image/*" onChange={handleTempImage} />
                            </label>
                            <span className="text-[10px] text-gray-600">Usa a do monstro se vazio</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-4 custom-scrollbar">
                    {allCreatures.map(creature => (
                        <Card key={creature.id} className={`border ${getElementColor(creature.element).split(' ')[1]} ${getElementColor(creature.element).split(' ')[2]} relative group`}>
                        <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    {creature.image && <img src={creature.image} className="w-10 h-10 rounded object-cover border border-white/10 bg-black/50" alt={creature.name}/>}
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{creature.name}</h3>
                                        <span className={`text-xs uppercase font-bold px-2 py-0.5 rounded border ${getElementColor(creature.element)}`}>
                                        {creature.element} • VD {creature.vd}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    {creature.isCustom && (
                                        <Button size="icon" variant="ghost" onClick={() => handleDelete(creature.id)} className="h-8 w-8 text-red-500 hover:bg-red-950/30"><Trash2 size={16} /></Button>
                                    )}
                                    <Button 
                                        size="sm" 
                                        onClick={() => onSummon(creature, customImage || creature.image)} 
                                        className="bg-[#b91c1c] hover:bg-[#991b1b] text-white h-8"
                                    >
                                        Invocar
                                    </Button>
                                </div>
                            </div>

                            <p className="text-sm text-gray-400 mb-3 italic line-clamp-2" title={creature.description}>{creature.description}</p>

                            <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                            <div className="flex items-center gap-2 bg-[#0a0a0a] p-1 rounded border border-[#333]">
                                <Heart className="w-3 h-3 text-red-500" /> 
                                <span className="text-white font-mono">{creature.stats?.pv || 10} PV</span>
                            </div>
                            <div className="flex items-center gap-2 bg-[#0a0a0a] p-1 rounded border border-[#333]">
                                <Shield className="w-3 h-3 text-blue-500" /> 
                                <span className="text-white font-mono">DEF {creature.stats?.defense || 10}</span>
                            </div>
                            </div>

                            <div className="space-y-1">
                            {creature.attacks && creature.attacks.slice(0, 2).map((atk, i) => (
                                <div key={i} className="text-xs bg-[#0a0a0a]/50 p-1.5 rounded border border-[#333] flex justify-between">
                                <span className="text-white font-bold">{atk.name}</span>
                                <span className="text-gray-400">{atk.test} ({atk.damage})</span>
                                </div>
                            ))}
                            {creature.attacks && creature.attacks.length > 2 && <p className="text-[10px] text-center text-gray-500">e mais {creature.attacks.length - 2} ataques...</p>}
                            </div>
                        </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        )}

        {view === 'create' && (
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-white">Nome</Label>
                        <Input value={newMob.name} onChange={e => setNewMob({...newMob, name: e.target.value})} className="bg-[#0f0f0f] text-white" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white">Elemento</Label>
                        <Select value={newMob.element} onValueChange={v => setNewMob({...newMob, element: v})}>
                            <SelectTrigger className="bg-[#0f0f0f] text-white"><SelectValue /></SelectTrigger>
                            <SelectContent className="bg-[#1a1a1a]">{ELEMENTS.map(e => <SelectItem key={e} value={e} className="text-white">{e}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white">VD (Valor de Desafio)</Label>
                        <Input type="number" value={newMob.vd} onChange={e => setNewMob({...newMob, vd: parseInt(e.target.value)})} className="bg-[#0f0f0f] text-white" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white">Tamanho</Label>
                        <Select value={newMob.size} onValueChange={v => setNewMob({...newMob, size: v})}>
                            <SelectTrigger className="bg-[#0f0f0f] text-white"><SelectValue /></SelectTrigger>
                            <SelectContent className="bg-[#1a1a1a]">{['Pequeno', 'Médio', 'Grande', 'Enorme', 'Colossal'].map(s => <SelectItem key={s} value={s} className="text-white">{s}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="bg-[#0f0f0f] p-4 rounded border border-[#2a2a2a]">
                    <Label className="text-white mb-2 block">Estatísticas</Label>
                    <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
                        <div className="col-span-1"><span className="text-xs text-red-500 block">PV</span><Input type="number" value={newMob.stats.pv} onChange={e => setNewMob({...newMob, stats: {...newMob.stats, pv: parseInt(e.target.value)}})} className="bg-[#1a1a1a] text-white h-8" /></div>
                        <div className="col-span-1"><span className="text-xs text-blue-500 block">DEF</span><Input type="number" value={newMob.stats.defense} onChange={e => setNewMob({...newMob, stats: {...newMob.stats, defense: parseInt(e.target.value)}})} className="bg-[#1a1a1a] text-white h-8" /></div>
                        {['agi', 'for', 'int', 'pre', 'vig'].map(attr => (
                             <div key={attr} className="col-span-1"><span className="text-xs text-gray-500 block uppercase">{attr}</span><Input type="number" value={newMob.stats[attr]} onChange={e => setNewMob({...newMob, stats: {...newMob.stats, [attr]: parseInt(e.target.value)}})} className="bg-[#1a1a1a] text-white h-8 text-center" /></div>
                        ))}
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label className="text-white">Ataques</Label>
                        <Button size="sm" variant="outline" onClick={addAttack} className="h-6 text-xs">+ Ataque</Button>
                    </div>
                    {newMob.attacks.map((atk, idx) => (
                        <div key={idx} className="flex gap-2">
                            <Input placeholder="Nome" value={atk.name} onChange={e => updateAttack(idx, 'name', e.target.value)} className="bg-[#0f0f0f] text-white flex-1" />
                            <Input placeholder="Teste (4d20+10)" value={atk.test} onChange={e => updateAttack(idx, 'test', e.target.value)} className="bg-[#0f0f0f] text-white w-32" />
                            <Input placeholder="Dano (2d8+5)" value={atk.damage} onChange={e => updateAttack(idx, 'damage', e.target.value)} className="bg-[#0f0f0f] text-white w-32" />
                            <Button size="icon" variant="ghost" onClick={() => removeAttack(idx)} className="text-red-500"><Trash2 size={16} /></Button>
                        </div>
                    ))}
                </div>

                <div className="space-y-2">
                    <Label className="text-white">Descrição / Habilidades</Label>
                    <Textarea value={newMob.description} onChange={e => setNewMob({...newMob, description: e.target.value})} className="bg-[#0f0f0f] text-white min-h-[80px]" />
                </div>

                <div className="flex items-center gap-4 bg-[#0f0f0f] p-3 rounded border border-[#2a2a2a]">
                    <div className="w-16 h-16 bg-black rounded flex items-center justify-center overflow-hidden border border-[#333] bg-black/50">
                        {newMob.image ? <img src={newMob.image} className="w-full h-full object-cover" alt="New Mob"/> : <ImageIcon className="text-gray-600"/>}
                    </div>
                    <div>
                        <label className="cursor-pointer bg-[#2a2a2a] hover:bg-[#333] text-white px-3 py-1.5 rounded text-sm flex items-center gap-2">
                            <ImageIcon size={16} /> Upload Imagem Padrão (PNG/JPG)
                            <input type="file" className="hidden" accept="image/*" onChange={handleNewMobImage} />
                        </label>
                        <p className="text-[10px] text-gray-500 mt-1">Suporta transparência (PNG) e imagens grandes.</p>
                    </div>
                </div>

                <Button onClick={handleCreate} className="w-full bg-[#b91c1c] text-white font-bold h-12 text-lg">
                    Salvar Criatura
                </Button>
            </div>
        )}

      </DialogContent>
    </Dialog>
  );
};

export default BestiaryModal;