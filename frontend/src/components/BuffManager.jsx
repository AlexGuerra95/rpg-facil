import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Plus, Trash2, Zap } from 'lucide-react';

const STAT_OPTIONS = [
    { value: 'defense', label: 'Defesa' },
    { value: 'attack_bonus', label: 'Ataque (Acerto)' },
    { value: 'damage_bonus', label: 'Dano' },
    { value: 'agi', label: 'Agilidade' },
    { value: 'for', label: 'Força' },
    { value: 'int', label: 'Intelecto' },
    { value: 'pre', label: 'Presença' },
    { value: 'vig', label: 'Vigor' },
    { value: 'pv_max', label: 'PV Máximo' },
    { value: 'pe_max', label: 'PE Máximo' },
    // NOVAS OPÇÕES DE RD
    { value: 'rd_fisico', label: 'RD Físico (Geral)' },
    { value: 'rd_balistico', label: 'RD Balístico' },
    { value: 'rd_sangue', label: 'RD Sangue' },
    { value: 'rd_morte', label: 'RD Morte' },
    { value: 'rd_energia', label: 'RD Energia' },
    { value: 'rd_conhecimento', label: 'RD Conhecimento' },
    { value: 'rd_medo', label: 'RD Medo' },
    { value: 'rd_mental', label: 'RD Mental' },
];

const BuffManager = ({ isOpen, onClose, buffs = [], onUpdate }) => {
    const [newBuff, setNewBuff] = useState({ name: '', stat: 'defense', value: 0 });

    const handleAdd = () => {
        if (!newBuff.name) return;
        const updated = [...buffs, { ...newBuff, id: Date.now() }];
        onUpdate(updated);
        setNewBuff({ name: '', stat: 'defense', value: 0 });
    };

    const handleRemove = (id) => {
        const updated = buffs.filter(b => b.id !== id);
        onUpdate(updated);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                <DialogHeader>
                    <DialogTitle className="text-white flex items-center gap-2">
                        <Zap className="text-[#facc15]" /> Efeitos Ativos & Buffs
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Formulário */}
                    <div className="grid grid-cols-4 gap-2 items-end">
                        <div className="col-span-2">
                            <Label className="text-white text-xs">Nome (Ex: Ritual X)</Label>
                            <Input 
                                value={newBuff.name} 
                                onChange={e => setNewBuff({...newBuff, name: e.target.value})}
                                className="bg-[#0f0f0f] border-[#333] text-white h-8 text-xs"
                            />
                        </div>
                        <div>
                            <Label className="text-white text-xs">Atributo</Label>
                            <Select value={newBuff.stat} onValueChange={v => setNewBuff({...newBuff, stat: v})}>
                                <SelectTrigger className="bg-[#0f0f0f] border-[#333] text-white h-8 text-xs"><SelectValue /></SelectTrigger>
                                <SelectContent className="bg-[#1a1a1a] border-[#333]">
                                    {STAT_OPTIONS.map(opt => (
                                        <SelectItem key={opt.value} value={opt.value} className="text-white text-xs">{opt.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label className="text-white text-xs">Valor</Label>
                            <Input 
                                type="number"
                                value={newBuff.value} 
                                onChange={e => setNewBuff({...newBuff, value: parseInt(e.target.value)})}
                                className="bg-[#0f0f0f] border-[#333] text-white h-8 text-xs"
                            />
                        </div>
                    </div>
                    <Button onClick={handleAdd} className="w-full h-8 text-xs bg-[#facc15] text-black hover:bg-[#eab308]">
                        <Plus size={14} className="mr-1" /> Adicionar Efeito
                    </Button>

                    {/* Lista */}
                    <div className="space-y-2 max-h-[200px] overflow-y-auto">
                        {buffs.length === 0 && <p className="text-center text-gray-500 text-xs italic">Nenhum efeito ativo.</p>}
                        {buffs.map(buff => (
                            <div key={buff.id} className="flex items-center justify-between bg-[#0f0f0f] p-2 rounded border border-[#333]">
                                <div>
                                    <span className="text-white text-sm font-bold block">{buff.name}</span>
                                    <span className="text-xs text-gray-400">
                                        {STAT_OPTIONS.find(s => s.value === buff.stat)?.label || buff.stat}: 
                                        <span className={buff.value > 0 ? 'text-green-400' : 'text-red-400'}> {buff.value > 0 ? '+' : ''}{buff.value}</span>
                                    </span>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => handleRemove(buff.id)} className="h-6 w-6 text-red-500">
                                    <Trash2 size={14} />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default BuffManager;