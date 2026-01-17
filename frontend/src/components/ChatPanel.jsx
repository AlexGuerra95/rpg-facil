import React, { useState, useEffect, useRef } from 'react';
import { db } from '../services/firebase';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { useGame } from '../contexts/GameContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Send, MessageSquare, Ghost, User, Trash2 } from 'lucide-react'; // Adicionei Trash2
import { toast } from 'sonner'; // Importante para o feedback

// Componente Interno Real
const ChatPanelInternal = ({ roomId, isHost, roomPlayers }) => {
    const { user } = useAuth();
    const { sendChatMessage, clearChat } = useGame(); // Peguei o clearChat daqui
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [targetId, setTargetId] = useState('todos');
    const [isCleaning, setIsCleaning] = useState(false); // Estado para loading do botão
    
    // Ref para o container de scroll
    const chatContainerRef = useRef(null);

    const availablePlayers = roomPlayers ? roomPlayers.filter(p => p.uid !== user?.uid) : [];

    useEffect(() => {
        if (!roomId) return;
        const q = query(collection(db, 'rooms', roomId, 'messages'), orderBy('timestamp', 'asc'), limit(100));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setMessages(msgs);
        });
        return unsubscribe;
    }, [roomId]);

    // Scroll automático
    useEffect(() => { 
        if (chatContainerRef.current) {
            const { scrollHeight, clientHeight } = chatContainerRef.current;
            chatContainerRef.current.scrollTo({
                top: scrollHeight - clientHeight,
                behavior: 'smooth'
            });
        }
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        
        setTimeout(() => {
            if (targetId === 'todos') {
                sendChatMessage(newMessage, 'public');
            } else {
                const targetPlayer = roomPlayers.find(p => p.uid === targetId);
                const targetName = targetPlayer ? targetPlayer.nickname : 'Desconhecido';
                sendChatMessage(newMessage, 'private', targetId, targetName);
            }
            setNewMessage('');
        }, 10);
    };

    // --- NOVA FUNÇÃO DE LIMPEZA ---
    const handleClearChat = async () => {
        if (!isHost) return;
        
        if (window.confirm("⚠️ ATENÇÃO: Isso apagará TODO o histórico do chat para TODOS os jogadores.\n\nDeseja continuar?")) {
            setIsCleaning(true);
            const success = await clearChat();
            if (success) {
                toast.success("Chat limpo para todos.");
            } else {
                toast.error("Erro ao limpar chat.");
            }
            setIsCleaning(false);
        }
    };

    const visibleMessages = messages.filter(msg => {
        if (msg.type === 'public' || msg.type === 'roll' || msg.type === 'system') return true;
        if (isHost) return true;
        if (msg.type === 'private') return msg.senderUid === user.uid || msg.targetId === user.uid;
        return false;
    });

    return (
        <div className="flex flex-col h-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-xl" data-testid="chat-panel">
            {/* HEADER DO CHAT */}
            <div className="p-3 border-b border-[#2a2a2a] bg-[#0f0f0f] flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-bold text-white uppercase tracking-wider">Comunicação</span>
                </div>

                {/* BOTÃO DE LIMPEZA (SÓ PARA O HOST) */}
                {isHost && (
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 text-gray-500 hover:text-red-500 hover:bg-red-900/20 transition-colors"
                        onClick={handleClearChat}
                        disabled={isCleaning}
                        title="Limpar Chat (Apenas Mestre)"
                    >
                        {isCleaning ? <span className="animate-spin text-xs">⏳</span> : <Trash2 size={14} />}
                    </Button>
                )}
            </div>
            
            <div 
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#151515]"
            >
                {visibleMessages.length === 0 && <p className="text-center text-gray-600 text-xs italic mt-4">Sem transmissões...</p>}
                
                {visibleMessages.map((msg) => {
                    const isMe = msg.senderUid === user.uid;
                    const isRoll = msg.type === 'roll';
                    const isSystem = msg.type === 'system';
                    const isPrivate = msg.type === 'private';

                    // Busca dados do remetente para mostrar o avatar
                    const senderPlayer = roomPlayers.find(p => p.uid === msg.senderUid);
                    const senderAvatar = senderPlayer?.avatar || senderPlayer?.profilePicture;

                    if (isRoll || isSystem) {
                        return (
                        <div key={msg.id} className="flex justify-center my-2">
                            <div className={`border rounded-lg p-2 text-xs text-center w-full max-w-[90%] ${isSystem ? 'bg-purple-900/20 border-purple-500/30' : 'bg-[#eab308]/10 border-[#eab308]/30'}`}>
                            <span className={`${isSystem ? 'text-purple-400' : 'text-[#facc15]'} font-bold block mb-1`}>{isSystem ? 'SISTEMA' : `${msg.senderName} rolou dados`}</span>
                            <div className="text-white whitespace-pre-wrap font-mono">{msg.text.replace('🎲', '').trim()}</div>
                            </div>
                        </div>
                        );
                    }

                    return (
                        <div key={msg.id} className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                            
                            {/* AVATAR DO JOGADOR NO CHAT */}
                            <div className="shrink-0 w-8 h-8 rounded-full bg-[#0a0a0a] border border-[#333] overflow-hidden flex items-center justify-center">
                                {senderAvatar ? (
                                    <img src={senderAvatar} alt={msg.senderName} className="w-full h-full object-cover" />
                                ) : (
                                    <User size={14} className="text-gray-500" />
                                )}
                            </div>

                            <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[80%]`}>
                                <div className="flex items-baseline gap-2 mb-1">
                                    <span className={`text-[10px] font-bold ${isMe ? 'text-[#b91c1c]' : 'text-gray-400'} flex items-center gap-1`}>
                                    {isPrivate && <Ghost size={10} className="text-purple-400" />}
                                    {msg.senderName}
                                    {isPrivate && <span className="text-purple-400 font-normal lowercase">{' '}&rarr; {msg.targetName || 'Alguém'}</span>}
                                    </span>
                                </div>
                                <div className={`px-3 py-2 rounded-lg text-sm break-words shadow-sm ${isPrivate ? 'bg-purple-900/40 text-purple-100 border border-purple-500/30' : isMe ? 'bg-[#b91c1c] text-white rounded-tr-none' : 'bg-[#2a2a2a] text-gray-200 rounded-tl-none'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="p-2 bg-[#0f0f0f] border-t border-[#2a2a2a] flex flex-col gap-2">
                <div className="flex items-center gap-2 px-1">
                    <span className="text-[10px] text-gray-500 uppercase font-bold">Enviar para:</span>
                    <select value={targetId} onChange={(e) => setTargetId(e.target.value)} className="bg-transparent text-xs text-[#facc15] border-none outline-none cursor-pointer font-bold hover:text-white focus:ring-0 w-auto">
                        <option value="todos" className="bg-[#1a1a1a] text-white">Todos (Público)</option>
                        {availablePlayers.map(p => (<option key={p.uid} value={p.uid} className="bg-[#1a1a1a] text-white">{p.nickname}</option>))}
                    </select>
                </div>
                <form onSubmit={handleSendMessage} className="flex gap-2">
                    <Input value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder={targetId === 'todos' ? "Mensagem pública..." : `Sussurrar...`} className={`bg-[#1a1a1a] border-[#333] text-white text-sm focus:border-[#b91c1c] ${targetId !== 'todos' ? 'border-purple-500/50' : ''}`} />
                    <Button type="submit" size="icon" className={`${targetId !== 'todos' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-[#b91c1c] hover:bg-[#991b1b]'} text-white shrink-0`}><Send className="w-4 h-4" /></Button>
                </form>
            </div>
        </div>
    );
};

// Wrapper para segurança
const ChatPanelWrapper = (props) => {
    // Certifique-se de pegar o isHost aqui também se ele não vier via props
    const { roomPlayers, isHost } = useGame(); 
    
    // Passa isHost do contexto se não vier nas props (garantia dupla)
    const hostStatus = props.isHost !== undefined ? props.isHost : isHost;

    return <ChatPanelInternal {...props} isHost={hostStatus} roomPlayers={roomPlayers || []} />;
}

export default ChatPanelWrapper;