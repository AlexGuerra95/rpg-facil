import React, { useEffect, useRef, useState } from 'react';
import { db } from '../services/firebase';
import { doc, onSnapshot, collection, query, orderBy, limit, updateDoc } from 'firebase/firestore';
import { SFX, playSound } from '../data/sounds';
import { Button } from './ui/button';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { Input } from './ui/input';

const AudioController = ({ roomId, isHost }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [musicUrl, setMusicUrl] = useState('');
  const [volume, setVolume] = useState(0.3);
  const [showDJ, setShowDJ] = useState(false);
  
  const musicRef = useRef(new Audio());
  const lastMsgRef = useRef(null);

  // 1. Tocar SFX (Dados e Chat)
  useEffect(() => {
    if (isMuted || !roomId) return;

    const q = query(collection(db, 'rooms', roomId, 'messages'), orderBy('timestamp', 'desc'), limit(1));
    
    const unsub = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const msg = snapshot.docs[0].data();
        const msgId = snapshot.docs[0].id;

        // Só toca se for mensagem nova
        if (lastMsgRef.current && lastMsgRef.current !== msgId) {
            if (msg.text.includes('🎲')) {
                playSound(SFX.ROLL, 0.6);
            } else {
                playSound(SFX.CHAT, 0.4);
            }
        }
        lastMsgRef.current = msgId;
      }
    });
    return unsub;
  }, [roomId, isMuted]);

  // 2. Tocar Música de Fundo
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'rooms', roomId), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.musicUrl && data.musicUrl !== musicUrl) {
            setMusicUrl(data.musicUrl);
            if (!isMuted) {
                musicRef.current.src = data.musicUrl;
                musicRef.current.loop = true;
                musicRef.current.volume = volume;
                musicRef.current.play().catch(e => console.log("Autoplay bloqueado"));
            }
        } else if (!data.musicUrl) {
            musicRef.current.pause();
            setMusicUrl('');
        }
      }
    });
    return unsub;
  }, [roomId, musicUrl, isMuted]);

  const handleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) musicRef.current.pause();
    else if (musicUrl) musicRef.current.play();
  };

  const handleUpdateMusic = async (url) => {
    try { await updateDoc(doc(db, 'rooms', roomId), { musicUrl: url }); } catch(e) {}
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-end gap-2">
      {isHost && showDJ && (
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-3 rounded-lg shadow-xl mb-2 w-64">
            <p className="text-xs text-gray-400 mb-2 uppercase font-bold">DJ da Sessão</p>
            <Input 
                placeholder="Link do MP3" 
                className="h-8 text-xs bg-[#0f0f0f] text-white border-[#333] mb-2"
                onKeyDown={(e) => { if(e.key === 'Enter') handleUpdateMusic(e.currentTarget.value); }}
            />
            <Button size="sm" variant="destructive" className="h-6 text-[10px] w-full" onClick={() => handleUpdateMusic('')}>Parar Música</Button>
        </div>
      )}

      <div className="flex gap-2">
        <Button variant="outline" size="icon" onClick={handleMute} className={`rounded-full shadow-lg ${isMuted ? 'bg-red-900 text-white' : 'bg-[#1a1a1a] text-green-500'}`}>
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </Button>
        {isHost && (
            <Button variant="outline" size="icon" onClick={() => setShowDJ(!showDJ)} className="rounded-full shadow-lg bg-[#1a1a1a] text-gray-400">
                <Music size={18} />
            </Button>
        )}
      </div>
    </div>
  );
};

export default AudioController;