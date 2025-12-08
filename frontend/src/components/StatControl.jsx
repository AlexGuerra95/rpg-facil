import React, { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';

export function StatControl({ label, value, max, onChange, color = "red" }) {
  const [localValue, setLocalValue] = useState(value?.toString() || "0");

  useEffect(() => {
    setLocalValue(value?.toString() || "0");
  }, [value]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      setLocalValue('');
      return;
    }
    const num = parseInt(val);
    if (!isNaN(num)) {
      // Se o valor vier do input manual, respeita o máximo.
      // Se vier do banco (mestre), aceita o valor excedente.
      const limitedVal = max !== undefined ? Math.min(num, max) : num;
      setLocalValue(limitedVal.toString());
      onChange(limitedVal);
    }
  };

  const handleBlur = () => {
    if (localValue === '') {
      setLocalValue(value?.toString() || "0");
      onChange(value || 0);
    }
  };

  const adjust = (delta) => {
    const current = parseInt(localValue) || 0;
    let next = Math.max(0, current + delta);
    
    // Lógica de Overheal: Se já estiver acima do máximo, não deixa subir mais pelo botão,
    // mas permite descer. Se estiver abaixo, trava no máximo.
    if (max !== undefined && current >= max && delta > 0) {
        // Não faz nada (impede subir manualmente acima do max)
        // O Mestre usa o botão especial da ficha para subir mais
        return; 
    } else if (max !== undefined && next > max) {
        next = max;
    }
    
    onChange(next);
  };

  const colorClasses = {
    red: "border-red-900/50 bg-red-950/20 text-red-200",
    blue: "border-blue-900/50 bg-blue-950/20 text-blue-200",
    yellow: "border-yellow-900/50 bg-yellow-950/20 text-yellow-200",
    green: "border-green-900/50 bg-green-950/20 text-green-200",
  };

  const theme = colorClasses[color] || colorClasses.red;
  const isOverhealed = max !== undefined && (parseInt(localValue) > max);

  return (
    <div className="flex flex-col w-full gap-1">
      {label && (
        <div className="flex justify-between text-[11px] uppercase tracking-wider font-bold text-gray-300">
          <span>{label}</span>
          {max !== undefined && (
            <span className={isOverhealed ? "text-[#facc15] animate-pulse" : "text-gray-500"}>
                {isOverhealed ? 'SOBRECARGA' : ''} Max: {max}
            </span>
          )}
        </div>
      )}
      
      <div className={`flex items-center h-10 w-full border rounded-md overflow-hidden ${theme} ${isOverhealed ? 'ring-1 ring-[#facc15] border-[#facc15]' : ''}`}>
        <button 
          onClick={() => adjust(-1)}
          className="h-full w-10 flex-shrink-0 flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors border-r border-white/10"
          type="button"
        >
          <Minus size={16} />
        </button>

        <input
          type="tel"
          value={localValue}
          onChange={handleInputChange}
          onBlur={handleBlur}
          onFocus={(e) => e.target.select()}
          className={`flex-1 w-full bg-transparent text-center font-mono text-lg focus:outline-none min-w-0 px-1 ${isOverhealed ? 'text-[#facc15] font-bold' : ''}`} 
        />

        <button 
          onClick={() => adjust(1)}
          className="h-full w-10 flex-shrink-0 flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors border-l border-white/10"
          type="button"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}