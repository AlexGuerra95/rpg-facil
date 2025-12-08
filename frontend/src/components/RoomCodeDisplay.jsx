import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

const RoomCodeDisplay = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Código copiado!");
    
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Rótulo com acento corrigido */}
      <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold">
        Código da Mesa
      </span>
      
      {/* Cartão do Código */}
      <button 
        onClick={handleCopy}
        className="group relative flex items-center gap-3 bg-[#0f0f0f] border border-[#2a2a2a] hover:border-[#facc15] px-4 py-2 rounded-md transition-all duration-200 active:scale-95"
        title="Clique para copiar"
      >
        <span className="text-2xl font-mono font-bold text-white tracking-[0.2em] group-hover:text-[#facc15] transition-colors">
          {code}
        </span>
        
        <div className="border-l border-[#333] pl-3">
            {copied ? (
                <Check className="w-4 h-4 text-green-500" />
            ) : (
                <Copy className="w-4 h-4 text-gray-500 group-hover:text-white" />
            )}
        </div>

        {/* Efeito de "Scan" decorativo */}
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
      </button>
    </div>
  );
};

export default RoomCodeDisplay;