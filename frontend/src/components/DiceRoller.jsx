import React from 'react';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Dice6 } from 'lucide-react';
import { toast } from 'sonner';

export const rollDice = (numberOfDice, bonus = 0, skillName = 'Teste', characterName = 'Jogador') => {
  // Roll X d20s
  const rolls = [];
  for (let i = 0; i < numberOfDice; i++) {
    rolls.push(Math.floor(Math.random() * 20) + 1);
  }
  
  // Keep highest
  const highest = Math.max(...rolls, 0);
  const total = highest + bonus;
  
  return {
    rolls,
    highest,
    bonus,
    total,
    skillName,
    characterName
  };
};

export const sendRollToChat = async (roomId, rollResult, userId, userName) => {
  const messagesRef = collection(db, 'rooms', roomId, 'messages');
  
  const rollMessage = {
    from: userId,
    fromName: userName,
    to: 'all',
    content: formatRollMessage(rollResult),
    timestamp: serverTimestamp(),
    isPrivate: false,
    isDiceRoll: true,
    rollData: rollResult
  };
  
  await addDoc(messagesRef, rollMessage);
};

const formatRollMessage = (result) => {
  const { characterName, skillName, rolls, highest, bonus, total } = result;
  
  return `🎲 **${characterName}** rolou **${skillName}**: [${rolls.join(', ')}] (Maior: ${highest}) ${bonus > 0 ? `+ ${bonus}` : ''} = **${total}**`;
};

// Component for clickable dice button
export const DiceButton = ({ numberOfDice, bonus, skillName, characterName, roomId, userId, userName, className = '' }) => {
  const handleRoll = async () => {
    const result = rollDice(numberOfDice, bonus, skillName, characterName);
    
    toast.success(`Rolou ${result.total}!`);
    
    if (roomId && userId) {
      try {
        await sendRollToChat(roomId, result, userId, userName);
      } catch (error) {
        console.error('Error sending roll to chat:', error);
      }
    }
  };
  
  return (
    <button
      onClick={handleRoll}
      className={`inline-flex items-center gap-1 px-2 py-1 rounded bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-xs transition-all hover:scale-105 ${className}`}
      title={`Rolar ${numberOfDice}d20 + ${bonus}`}
    >
      <Dice6 className="w-3 h-3" />
      Rolar
    </button>
  );
};

export default DiceButton;
