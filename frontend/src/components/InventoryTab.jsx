import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ITEMS, ITEM_CATEGORIES } from '../data/items';
import { 
  calculateInventoryCapacity, 
  calculateInventorySpacesUsed, 
  canUseItemCategory,
  getPatentLimits,
  countCategoryItems,
  getPatentData
} from '../utils/calculations';
import { calculateItemStats } from '../utils/itemLogic';
import { Plus, Trash2, Package, Sword, Shield, ArrowRight, User, BadgeCheck, CreditCard, Wrench, Hand } from 'lucide-react';
import { toast } from 'sonner';
import { useGame } from '../contexts/GameContext'; 
import { doc, updateDoc, arrayUnion } from 'firebase/firestore'; 
import { db } from '../services/firebase';
import ItemModificationModal from './ItemModificationModal';

const InventoryTab = ({ character, onUpdate, readOnly = false }) => {
  const { roomPlayers } = useGame(); 
  
  const [showAddItem, setShowAddItem] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showModModal, setShowModModal] = useState(false);
  
  const [itemToTransfer, setItemToTransfer] = useState(null);     
  const [transferTargetId, setTransferTargetId] = useState('');
  const [itemToModify, setItemToModify] = useState(null);
  
  // ESTADOS PARA CRIAÇÃO DE ITEM
  const [selectedItemId, setSelectedItemId] = useState('');
  const [customItemName, setCustomItemName] = useState('');
  const [customItemCategory, setCustomItemCategory] = useState('I');
  
  // Novos estados para detalhes de item customizado
  const [customItemType, setCustomItemType] = useState('equipment'); // equipment, weapon, armor
  const [customStats, setCustomStats] = useState({
      damage: '1d6',
      critical: '20/x2',
      damageType: 'Físico',
      range: 'Curto',
      defense: '+2'
  });

  const inventory = (character.inventory || []).map(item => 
    calculateItemStats ? calculateItemStats(item) : item
  );
  
  const capacity = calculateInventoryCapacity(character.attributes?.for || 0);
  const spacesUsed = calculateInventorySpacesUsed(inventory);

  const patentData = getPatentData ? getPatentData(character.nex || 5) : { name: 'Agente', credit: '-', limits: { I: 99, II: 99, III: 99, IV: 99 } };
  const currentLimits = patentData.limits;
  const currentCounts = countCategoryItems ? countCategoryItems(character.inventory) : { I: 0, II: 0, III: 0, IV: 0 };
  const handleAddItem = () => {
    let newItem = null;

    if (selectedItemId) {
      // ADICIONAR ITEM DO LIVRO (CLONE REAL)
      const item = ITEMS.find(i => i.id === selectedItemId);
      if (!item) return;
      
      // CRUCIAL: Criamos um novo array de mods vazio para que ele não aponte para a referência original
      newItem = { 
          ...item, 
          id: `${item.id}-${Date.now()}`, 
          mods: [], // Nova lista vazia
          isEquipped: false 
      };
    } else if (customItemName.trim()) {
      // ADICIONAR ITEM CUSTOMIZADO
      const categorySpaces = { '0': 0, 'I': 1, 'II': 2, 'III': 3, 'IV': 4 };
      
      newItem = {
          id: `custom-${Date.now()}`,
          name: customItemName,
          category: customItemCategory,
          type: customItemType,
          slots: categorySpaces[customItemCategory] || 1,
          image: null,
          mods: [], // Nova lista vazia
          isEquipped: false
      };

      if (customItemType === 'weapon') {
          newItem.damage = customStats.damage;
          newItem.critical = customStats.critical;
          newItem.damageType = customStats.damageType;
          newItem.range = customStats.range;
      }

      if (customItemType === 'armor') {
          newItem.defense = customStats.defense;
      }
    }

    if (!newItem) return;

    if (canUseItemCategory && !canUseItemCategory(character.nex || 5, newItem.category)) {
        toast.warning(`Atenção: Patente insuficiente.`);
    }
    
    if (newItem.category !== '0') {
        const count = currentCounts[newItem.category] || 0;
        const limit = currentLimits[newItem.category] || 0;
        if (count >= limit) {
            toast.warning(`Limite de Categoria ${newItem.category} excedido! (${count + 1}/${limit})`);
        }
    }

    const itemSlots = parseInt(newItem.slots || 1);
    if (spacesUsed + itemSlots > capacity) {
        toast.warning('Cuidado: Você entrou em sobrepeso!');
    }

    onUpdate({
      ...character,
      inventory: [...(character.inventory || []), newItem]
    });
    
    // Reset dos campos
    setSelectedItemId(''); 
    setCustomItemName(''); 
    setShowAddItem(false);
    setCustomItemType('equipment'); 
    toast.success('Item adicionado');
  };

  const handleRemoveItem = (itemId) => {
    onUpdate({
      ...character,
      inventory: inventory.filter(item => item.id !== itemId)
    });
    toast.info('Item removido');
  };

  const toggleEquip = (itemId) => {
      const newInventory = (character.inventory || []).map(item => {
          if (item.id === itemId) {
              return { ...item, isEquipped: !item.isEquipped };
          }
          return item;
      });
      onUpdate({ ...character, inventory: newInventory });
      toast.success("Inventário atualizado.");
  };

  const openModModal = (item) => {
      // Passamos uma cópia segura para o modal
      setItemToModify({ ...item, mods: [...(item.mods || [])] });
      setShowModModal(true);
  };

  const handleSaveMods = (itemId, newMods) => {
      const originalInventory = character.inventory || [];
      const newInventory = originalInventory.map(item => {
          if (item.id === itemId) {
              // Aqui garantimos que o item receba uma NOVA lista de mods, sem afetar outros itens
              return { ...item, mods: [...newMods] };
          }
          return item;
      });
      onUpdate({ ...character, inventory: newInventory });
      toast.success("Arma modificada!");
  };

  const openTransferModal = (item) => { setItemToTransfer(item); setShowTransferModal(true); };
  
  const handleTransfer = async () => {
      if (!itemToTransfer || !transferTargetId) return;
      const targetPlayer = roomPlayers.find(p => p.uid === transferTargetId);
      if (!targetPlayer || !targetPlayer.characterId) { toast.error("Jogador sem ficha."); return; }
      try {
          // Clone real ao transferir também
          const itemToSend = { 
              ...itemToTransfer, 
              id: `${itemToTransfer.id.split('-')[0]}-${Date.now()}-transf`, 
              mods: [...(itemToTransfer.mods || [])], // Copia profunda dos mods
              isEquipped: false 
          };
          const targetRef = doc(db, 'characters', targetPlayer.characterId);
          await updateDoc(targetRef, { inventory: arrayUnion(itemToSend) });
          onUpdate({ ...character, inventory: inventory.filter(item => item.id !== itemToTransfer.id) });
          toast.success(`Enviado para ${targetPlayer.nickname}!`); setShowTransferModal(false);
      } catch (error) { toast.error("Erro ao transferir."); }
  };
  
  const eligibleTargets = roomPlayers ? roomPlayers.filter(p => p.characterId && p.characterId !== character.id && !p.isMonster) : [];

  return (
    <div className="space-y-4" data-testid="inventory-tab">
      
      {/* HEADER DA ORDEM */}
      <Card className="bg-[#1a1a1a] border border-[#facc15]/30">
          <CardContent className="p-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                  <BadgeCheck className="text-[#facc15] w-5 h-5" />
                  <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Patente</p>
                      <p className="text-white font-bold leading-none">{patentData.name}</p>
                  </div>
              </div>
              <div className="text-right">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider flex items-center justify-end gap-1">
                      <CreditCard size={10} /> Crédito
                  </p>
                  <p className="text-[#facc15] font-bold leading-none">{patentData.credit}</p>
              </div>
          </CardContent>
      </Card>

      {/* PAINEL DE LIMITES */}
      <div className="grid grid-cols-5 gap-2 mb-2">
          <div className="bg-[#0f0f0f] border border-[#2a2a2a] rounded p-1 text-center">
              <span className="text-[10px] text-gray-500 block">CARGA</span>
              <span className={`text-sm font-bold ${spacesUsed > capacity ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                  {spacesUsed}/{capacity}
              </span>
          </div>
          {['I', 'II', 'III', 'IV'].map(cat => {
              const count = currentCounts[cat] || 0;
              const limit = currentLimits[cat] || 0;
              const isOver = count > limit;
              const isLocked = limit === 0;
              return (
                  <div key={cat} className={`bg-[#0f0f0f] border rounded p-1 text-center ${isOver ? 'border-red-800 bg-red-900/20' : 'border-[#2a2a2a]'} ${isLocked ? 'opacity-50' : ''}`}>
                      <span className="text-[10px] text-gray-500 block">CAT {cat}</span>
                      <span className={`text-sm font-bold ${isOver ? 'text-red-400' : 'text-white'}`}>
                          {count}/{limit}
                      </span>
                  </div>
              );
          })}
      </div>

      {!readOnly && (
        <Button data-testid="add-item-button" onClick={() => setShowAddItem(true)} className="w-full bg-[#b91c1c] hover:bg-[#991b1b] text-white">
          <Plus className="w-4 h-4 mr-2" /> Adicionar Item
        </Button>
      )}

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-[#0f0f0f]">
          <TabsTrigger value="general">Gerais</TabsTrigger>
          <TabsTrigger value="weapons">Armas</TabsTrigger>
          <TabsTrigger value="armor">Proteção</TabsTrigger>
        </TabsList>

        {['general', 'weapons', 'armor'].map(tabValue => (
            <TabsContent key={tabValue} value={tabValue} className="space-y-2 mt-4">
                {inventory.filter(item => {
                    if (tabValue === 'weapons') return item.type === 'weapon';
                    if (tabValue === 'armor') return item.type === 'armor';
                    return item.type !== 'weapon' && item.type !== 'armor';
                }).map((item) => (
                    <Card key={item.id} className={`bg-[#0f0f0f] border ${item.isEquipped ? 'border-green-500 bg-green-900/10' : item.type === 'weapon' ? 'border-[#b91c1c]/30' : item.type === 'armor' ? 'border-[#10b981]/30' : 'border-[#2a2a2a]'}`}>
                        <CardContent className="p-2">
                            <div className="flex items-start gap-3">
                                
                                {/* FOTO DO ITEM */}
                                <div className="w-12 h-12 bg-[#151515] rounded border border-[#333] flex items-center justify-center overflow-hidden shrink-0 relative">
                                    {item.image ? (
                                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }} />
                                    ) : null}
                                    <div className={item.image ? 'hidden' : 'block'}>
                                        {item.type === 'weapon' ? <Sword size={20} className="text-[#b91c1c]" /> : 
                                         item.type === 'armor' ? <Shield size={20} className="text-[#10b981]" /> : 
                                         <Package size={20} className="text-gray-500" />}
                                    </div>
                                    {/* Indicador de Mods */}
                                    {item.mods && item.mods.length > 0 && (
                                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#facc15] rounded-full text-black text-[9px] font-bold flex items-center justify-center border border-black">{item.mods.length}</div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h3 className={`font-bold text-sm ${item.isEquipped ? 'text-green-400' : 'text-white'}`}>
                                            {item.name} {item.isEquipped && '(Equipado)'}
                                        </h3>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded bg-[#2a2a2a] border border-[#333] ${item.category !== '0' && (currentCounts[item.category] > currentLimits[item.category]) ? 'text-red-500 border-red-900' : 'text-gray-400'}`}>
                                            {item.category}
                                        </span>
                                    </div>
                                    
                                    <div className="text-xs text-gray-400">
                                        {item.type === 'weapon' && <span>Dano: {item.damage} | Crit: {item.critical}</span>}
                                        {item.type === 'armor' && <span>Defesa: {item.defense}</span>}
                                        {!['weapon', 'armor'].includes(item.type) && <span>{item.description || 'Item diverso'}</span>}
                                    </div>
                                </div>

                                {!readOnly && (
                                    <div className="flex flex-col gap-1">
                                        {/* BOTÃO EQUIPAR */}
                                        {(item.type === 'weapon' || item.type === 'armor' || item.type === 'equipment') && (
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                onClick={() => toggleEquip(item.id)} 
                                                className={`h-6 w-6 ${item.isEquipped ? 'text-green-400 bg-green-900/20' : 'text-gray-500 hover:text-green-400'}`} 
                                                title={item.isEquipped ? "Desequipar" : "Equipar"}
                                            >
                                                {item.type === 'armor' ? <Shield size={12} /> : <Hand size={12} />}
                                            </Button>
                                        )}

                                        {/* BOTÃO MODIFICAR (SÓ PARA ARMAS/ARMADURAS) */}
                                        {(item.type === 'weapon' || item.type === 'armor') && (
                                            <Button variant="ghost" size="icon" onClick={() => openModModal(item)} className="h-6 w-6 text-[#facc15] hover:bg-[#facc15]/20" title="Oficina">
                                                <Wrench className="w-3 h-3" />
                                            </Button>
                                        )}
                                        <Button variant="ghost" size="icon" onClick={() => openTransferModal(item)} className="h-6 w-6 text-blue-400 hover:bg-blue-900/20"><ArrowRight className="w-3 h-3" /></Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)} className="h-6 w-6 text-red-500 hover:bg-red-900/20"><Trash2 className="w-3 h-3" /></Button>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                 {inventory.filter(item => {
                    if (tabValue === 'weapons') return item.type === 'weapon';
                    if (tabValue === 'armor') return item.type === 'armor';
                    return item.type !== 'weapon' && item.type !== 'armor';
                }).length === 0 && <p className="text-center text-gray-500 py-4 text-xs">Vazio.</p>}
            </TabsContent>
        ))}
      </Tabs>

      {/* MODAL ADICIONAR ITEM (AGORA COM SELETOR DE TIPO) */}
      <Dialog open={showAddItem} onOpenChange={setShowAddItem}>
        <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a]">
          <DialogHeader><DialogTitle className="text-white">Adicionar Item</DialogTitle></DialogHeader>
          <div className="space-y-4 mt-4">
            
            {/* OPÇÃO 1: LIVRO */}
            <div className="space-y-2 bg-[#0f0f0f] p-3 rounded border border-[#333]">
              <Label className="text-gray-400 text-xs uppercase font-bold">Do Livro de Regras</Label>
              <Select value={selectedItemId} onValueChange={setSelectedItemId}>
                <SelectTrigger className="bg-[#1a1a1a] border-[#333] text-white"><SelectValue placeholder="Buscar..." /></SelectTrigger>
                <SelectContent className="bg-[#1a1a1a] border-[#333] max-h-80">
                  {ITEMS
                    .filter(item => !item.id.startsWith('mod_') && !item.id.startsWith('mald_'))
                    .map(item => (
                        <SelectItem key={item.id} value={item.id} className="text-white">{item.name} (Cat. {item.category})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="text-center text-gray-500 text-xs">- OU CRIAR NOVO -</div>

            {/* OPÇÃO 2: CUSTOMIZADO (COM TIPOS) */}
            <div className="space-y-3 bg-[#0f0f0f] p-3 rounded border border-[#333]">
                <div>
                    <Label className="text-white text-xs">Nome</Label>
                    <Input placeholder="Ex: Espada das Sombras" value={customItemName} onChange={(e) => setCustomItemName(e.target.value)} className="bg-[#1a1a1a] border-[#333] text-white" />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <Label className="text-white text-xs">Categoria</Label>
                        <Select value={customItemCategory} onValueChange={setCustomItemCategory}>
                            <SelectTrigger className="bg-[#1a1a1a] border-[#333] text-white"><SelectValue /></SelectTrigger>
                            <SelectContent className="bg-[#1a1a1a] border-[#333]">
                            {Object.keys(ITEM_CATEGORIES).map(cat => <SelectItem key={cat} value={cat} className="text-white">Cat. {cat}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label className="text-white text-xs">Tipo</Label>
                        <Select value={customItemType} onValueChange={setCustomItemType}>
                            <SelectTrigger className="bg-[#1a1a1a] border-[#333] text-white"><SelectValue /></SelectTrigger>
                            <SelectContent className="bg-[#1a1a1a] border-[#333]">
                                <SelectItem value="equipment" className="text-white">Item Geral</SelectItem>
                                <SelectItem value="weapon" className="text-white">Arma</SelectItem>
                                <SelectItem value="armor" className="text-white">Proteção</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* CAMPOS CONDICIONAIS DE ARMA */}
                {customItemType === 'weapon' && (
                    <div className="grid grid-cols-2 gap-3 p-2 bg-[#1a1a1a] rounded border border-[#333] animate-in fade-in">
                        <div><Label className="text-white text-xs">Dano</Label><Input value={customStats.damage} onChange={e => setCustomStats({...customStats, damage: e.target.value})} className="h-8 text-xs bg-[#0f0f0f] text-white border-[#333]" placeholder="1d6" /></div>
                        <div><Label className="text-white text-xs">Crítico</Label><Input value={customStats.critical} onChange={e => setCustomStats({...customStats, critical: e.target.value})} className="h-8 text-xs bg-[#0f0f0f] text-white border-[#333]" placeholder="19/x2" /></div>
                        <div><Label className="text-white text-xs">Tipo Dano</Label><Input value={customStats.damageType} onChange={e => setCustomStats({...customStats, damageType: e.target.value})} className="h-8 text-xs bg-[#0f0f0f] text-white border-[#333]" placeholder="Corte" /></div>
                        <div><Label className="text-white text-xs">Alcance</Label><Input value={customStats.range} onChange={e => setCustomStats({...customStats, range: e.target.value})} className="h-8 text-xs bg-[#0f0f0f] text-white border-[#333]" placeholder="Curto" /></div>
                    </div>
                )}

                {/* CAMPOS CONDICIONAIS DE PROTEÇÃO */}
                {customItemType === 'armor' && (
                    <div className="p-2 bg-[#1a1a1a] rounded border border-[#333] animate-in fade-in">
                        <Label className="text-white text-xs">Defesa (Bônus)</Label>
                        <Input value={customStats.defense} onChange={e => setCustomStats({...customStats, defense: e.target.value})} className="bg-[#0f0f0f] text-white border-[#333]" placeholder="+5" />
                    </div>
                )}
            </div>

            <Button onClick={handleAddItem} disabled={!selectedItemId && !customItemName.trim()} className="w-full bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold">CRIAR ITEM</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showTransferModal} onOpenChange={setShowTransferModal}>
         <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a]">
            <DialogHeader><DialogTitle className="text-white flex items-center gap-2"><ArrowRight className="text-blue-400" /> Transferir Item</DialogTitle></DialogHeader>
            {itemToTransfer && (
                <div className="space-y-4 mt-2">
                    <div className="bg-[#0f0f0f] p-3 rounded border border-[#333] flex items-center gap-3">
                        <Package className="text-gray-400" />
                        <div><p className="text-white font-bold">{itemToTransfer.name}</p><p className="text-xs text-gray-500">Cat. {itemToTransfer.category}</p></div>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white">Enviar para:</Label>
                        <Select value={transferTargetId} onValueChange={setTransferTargetId}>
                            <SelectTrigger className="bg-[#0f0f0f] border-[#2a2a2a] text-white"><SelectValue placeholder="Escolha..." /></SelectTrigger>
                            <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                                {eligibleTargets.length === 0 ? <div className="p-2 text-xs text-gray-500 text-center">Ninguém por perto...</div> : eligibleTargets.map(p => (<SelectItem key={p.uid} value={p.uid} className="text-white"><div className="flex items-center gap-2"><User size={14} /> {p.nickname} ({p.characterName})</div></SelectItem>))}
                            </SelectContent>
                        </Select>
                    </div>
                    <Button onClick={handleTransfer} disabled={!transferTargetId} className="w-full bg-blue-600 hover:bg-blue-700 text-white">Confirmar Envio</Button>
                </div>
            )}
        </DialogContent>
      </Dialog>

      <ItemModificationModal 
        isOpen={showModModal} 
        onClose={() => setShowModModal(false)} 
        item={itemToModify} 
        onSave={handleSaveMods} 
      />

    </div>
  );
};

export default InventoryTab;