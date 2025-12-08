import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { Card, CardContent } from './ui/card';
import { Heart, Zap, Brain, Shield, Trash2 } from 'lucide-react';
import { calculateDerivedStats } from '../utils/calculations';
import { Button } from './ui/button';

const CharacterSheetMini = ({ characterId, playerName, onClick, isMonster = false, monsterStats = null, onRemove }) => {
  const [stats, setStats] = useState({ pv: 0, pe: 0, san: 0, def: 10 });

  useEffect(() => {
    if (isMonster && monsterStats) {
        setStats({
            pv: monsterStats.pv,
            pe: monsterStats.pe || 0,
            san: monsterStats.san || 0,
            def: monsterStats.defense
        });
        return;
    }

    if (!characterId) return;
    const charRef = doc(db, 'characters', characterId);
    const unsubscribe = onSnapshot(charRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        const derived = calculateDerivedStats(data);
        
        setStats({
          pv: data.currentPV !== undefined ? data.currentPV : derived.pv,
          pe: data.currentPE !== undefined ? data.currentPE : derived.pe,
          san: data.currentSAN !== undefined ? data.currentSAN : derived.san,
          def: derived.defense
        });
      }
    });
    return unsubscribe;
  }, [characterId, isMonster, monsterStats]);

  return (
    <Card 
      className={`bg-[#0f0f0f] border border-[#2a2a2a] hover:border-[#b91c1c] cursor-pointer transition-colors relative group ${isMonster ? 'border-l-4 border-l-red-600' : ''}`}
      onClick={onClick}
    >
      <CardContent className="p-3">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-white leading-none">{playerName}</h3>
            <p className="text-[10px] text-gray-500 uppercase mt-1">{isMonster ? 'Ameaça' : 'Agente'}</p>
          </div>
          
          {onRemove && (
            <Button 
                variant="ghost" 
                size="sm" 
                className="h-6 w-6 p-0 text-gray-600 hover:text-red-500 hover:bg-transparent absolute top-2 right-2"
                onClick={(e) => {
                    e.stopPropagation();
                    if(window.confirm(`Remover ${playerName} da mesa?`)) onRemove();
                }}
            >
                <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {/* PV - Vermelho */}
          <div className="bg-[#1a1a1a] rounded p-1">
            <div className="flex justify-center text-red-600 mb-1"><Heart size={12} /></div>
            <span className="text-xs font-bold text-white">{stats.pv}</span>
          </div>
          
          {/* PE - Amarelo (CORRIGIDO) */}
          <div className="bg-[#1a1a1a] rounded p-1">
            <div className="flex justify-center text-[#facc15] mb-1"><Zap size={12} /></div>
            <span className="text-xs font-bold text-white">{stats.pe}</span>
          </div>

          {/* SAN - Azul (CORRIGIDO) */}
          <div className="bg-[#1a1a1a] rounded p-1">
            <div className="flex justify-center text-[#3b82f6] mb-1"><Brain size={12} /></div>
            <span className="text-xs font-bold text-white">{stats.san}</span>
          </div>

          {/* DEF - Verde */}
          <div className="bg-[#1a1a1a] rounded p-1">
            <div className="flex justify-center text-green-600 mb-1"><Shield size={12} /></div>
            <span className="text-xs font-bold text-white">{stats.def}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CharacterSheetMini;