import React from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Plus, Minus } from 'lucide-react';

const StatInput = ({ 
  value, 
  onChange, 
  max, 
  min = 0, 
  readOnly = false,
  className = '',
  label,
  color = '#b91c1c'
}) => {
  const handleInputChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      onChange(0);
      return;
    }
    const num = parseInt(val);
    if (!isNaN(num)) {
      onChange(Math.max(min, Math.min(max || Infinity, num)));
    }
  };

  const handleIncrement = () => {
    const newVal = (value || 0) + 1;
    onChange(Math.min(max || Infinity, newVal));
  };

  const handleDecrement = () => {
    const newVal = (value || 0) - 1;
    onChange(Math.max(min, newVal));
  };

  const handleFocus = (e) => {
    e.target.select(); // Auto-select all on focus
  };

  if (readOnly) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <span className="text-2xl font-bold" style={{ color }}>
          {value}
        </span>
        {max && <span className="text-gray-400">/ {max}</span>}
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-between gap-1 w-full ${className}`}>
      <Button
        type="button"
        variant="outline"
        onClick={handleDecrement}
        disabled={value <= min}
        className="h-7 w-7 md:h-8 md:w-8 p-0 flex-shrink-0 bg-[#1a1a1a] border-[#2a2a2a] hover:bg-[#2a2a2a]"
      >
        <Minus className="w-3 h-3 text-white" />
      </Button>
      
      <Input
        type="number"
        value={value || ''}
        onChange={handleInputChange}
        onFocus={handleFocus}
        placeholder="0"
        className="bg-[#1a1a1a] border-[#2a2a2a] text-white text-lg md:text-xl font-bold w-14 md:w-20 text-center flex-shrink min-w-0"
      />
      
      <Button
        type="button"
        variant="outline"
        onClick={handleIncrement}
        disabled={max && value >= max}
        className="h-7 w-7 md:h-8 md:w-8 p-0 flex-shrink-0 bg-[#1a1a1a] border-[#2a2a2a] hover:bg-[#2a2a2a]"
      >
        <Plus className="w-3 h-3 text-white" />
      </Button>
      
      {max && <span className="text-gray-400 text-sm md:text-base whitespace-nowrap flex-shrink-0">/ {max}</span>}
    </div>
  );
};

export default StatInput;
