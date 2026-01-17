import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../services/firebase';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  onSnapshot,
  query,
  where,
  getDocs,
  deleteDoc,
  serverTimestamp,
  writeBatch // 👈 Adicionado para deletar em lote
} from 'firebase/firestore';
import { useAuth } from './AuthContext';

const GameContext = createContext({});

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
  const { user, nickname } = useAuth();
  const [currentRoom, setCurrentRoom] = useState(null);
  const [currentCharacter, setCurrentCharacter] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [roomPlayers, setRoomPlayers] = useState([]);
  const [isHost, setIsHost] = useState(false);

  const generateRoomCode = () => Math.floor(100000 + Math.random() * 900000).toString();

  // --- CRIAR SALA ---
  const createRoom = async (characterId = null, hostAvatar = '', hostAvatarPos = 50) => {
    if (!user) throw new Error('Usuário não autenticado');

    const roomCode = generateRoomCode();
    
    const roomData = {
      hostUid: user.uid,
      hostNickname: nickname,
      roomCode,
      createdAt: serverTimestamp(),
      activeHandout: null,
      clues: []
    };

    const roomRef = doc(collection(db, 'rooms'), roomCode);
    await setDoc(roomRef, roomData);

    const playerRef = doc(db, 'rooms', roomCode, 'players', user.uid);
    await setDoc(playerRef, {
        uid: user.uid,
        nickname,
        characterId,
        isHost: true,
        isMonster: false,
        avatar: hostAvatar, 
        avatarPositionY: hostAvatarPos,
        x: 50, 
        y: 50
    });

    setCurrentRoom({ id: roomCode, ...roomData });
    setIsHost(true);
    return roomCode;
  };

  // --- ENTRAR NA SALA ---
  const joinRoom = async (roomCode, characterId) => {
    if (!user) throw new Error('Usuário não autenticado');

    const roomRef = doc(db, 'rooms', roomCode);
    const roomSnap = await getDoc(roomRef);

    if (!roomSnap.exists()) {
      throw new Error('Mesa não encontrada');
    }

    const roomData = roomSnap.data();

    const playerRef = doc(db, 'rooms', roomCode, 'players', user.uid);
    const playerSnap = await getDoc(playerRef);

    let characterName = null;
    let profilePicture = null;
    let avatarPositionY = 50;

    if (characterId) {
      const charRef = doc(db, 'characters', characterId);
      const charSnap = await getDoc(charRef);
      if (charSnap.exists()) {
        const data = charSnap.data();
        characterName = data.name;
        profilePicture = data.profilePicture; 
        avatarPositionY = data.avatarPositionY || 20;
      }
    }

    const playerData = {
        uid: user.uid, 
        nickname: nickname,
        characterId, 
        characterName, 
        profilePicture, 
        avatarPositionY,
        isHost: roomData.hostUid === user.uid,
        isMonster: false
    };

    if (!playerSnap.exists()) {
        playerData.x = 50 + (Math.random() * 20 - 10);
        playerData.y = 50 + (Math.random() * 20 - 10);
    }

    await setDoc(playerRef, playerData, { merge: true });

    setCurrentRoom({ id: roomCode, ...roomData });
    setIsHost(roomData.hostUid === user.uid);
    return roomCode;
  };

  // --- ADICIONAR MONSTRO ---
  const addMonster = async (monsterData, x = 50, y = 50) => {
    if (!currentRoom || !isHost) return;

    const monsterId = `monster_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    const monsterRef = doc(db, 'rooms', currentRoom.id, 'players', monsterId);

    await setDoc(monsterRef, {
      uid: monsterId,
      nickname: monsterData.name || 'Criatura',
      characterId: monsterData.id || 'npc_generico',
      isMonster: true,
      isHost: false,
      profilePicture: monsterData.image || null,
      avatarPositionY: 20,
      x, 
      y,
      currentPv: monsterData.pv || 10,
      maxPv: monsterData.pv || 10,
      defense: monsterData.defense || 10
    });
  };

  // --- SAIR DA SALA ---
  const leaveRoom = async () => {
    if (!currentRoom || !user) return;
    const roomRef = doc(db, 'rooms', currentRoom.id);
    
    if (isHost) {
      await deleteDoc(roomRef);
    } else {
      const playerRef = doc(db, 'rooms', currentRoom.id, 'players', user.uid);
      await deleteDoc(playerRef);
    }
    setCurrentRoom(null);
    setIsHost(false);
  };

  // --- REMOVER JOGADOR OU MONSTRO ---
  const removePlayer = async (targetUid) => {
    if (!currentRoom || !isHost) return;
    const playerRef = doc(db, 'rooms', currentRoom.id, 'players', targetUid);
    await deleteDoc(playerRef);
  };

  // --- MOVER TOKEN ---
  const moveToken = async (uid, x, y) => {
    if (!currentRoom) return;
    
    setRoomPlayers(prev => prev.map(p => {
        if (p.uid === uid) return { ...p, x, y };
        return p;
    }));

    const playerRef = doc(db, 'rooms', currentRoom.id, 'players', uid);
    await updateDoc(playerRef, { x, y });
  };
  
  // --- SALVAR PERSONAGEM ---
  const saveCharacter = async (characterData) => {
    if (!user) throw new Error('Usuário não autenticado');
    const characterId = characterData.id || doc(collection(db, 'characters')).id;
    const charRef = doc(db, 'characters', characterId);
    const fullData = {
      ...characterData,
      id: characterId,
      ownerUid: user.uid,
      updatedAt: serverTimestamp()
    };
    await setDoc(charRef, fullData, { merge: true });
    return characterId;
  };

  // --- CARREGAR TODOS OS PERSONAGENS DO USUÁRIO ---
  const loadCharacters = async () => {
    if (!user) return [];
    const q = query(collection(db, 'characters'), where('ownerUid', '==', user.uid));
    const querySnapshot = await getDocs(q);
    const chars = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setCharacters(chars);
    return chars;
  };

  // --- CARREGAR UM PERSONAGEM ESPECÍFICO ---
  const loadCharacter = async (characterId) => {
    const charRef = doc(db, 'characters', characterId);
    const charSnap = await getDoc(charRef);
    if (charSnap.exists()) {
      const charData = { id: charSnap.id, ...charSnap.data() };
      setCurrentCharacter(charData);
      return charData;
    }
    return null;
  };

  // --- DELETAR PERSONAGEM ---
  const deleteCharacter = async (characterId) => {
    if (!user) throw new Error('Usuário não autenticado');
    if (!characterId) throw new Error('ID do personagem não fornecido');
    
    try {
      const charRef = doc(db, 'characters', characterId);
      const charSnap = await getDoc(charRef);
      
      if (!charSnap.exists()) {
        throw new Error('Personagem não encontrado');
      }
      
      // Segurança: só deleta se for o dono
      if (charSnap.data().ownerUid !== user.uid) {
        throw new Error('Você não tem permissão para deletar esta ficha');
      }
      
      await deleteDoc(charRef);
      
      // Atualiza estado local removendo o personagem
      setCharacters(prev => prev.filter(c => c.id !== characterId));
      
      return true;
    } catch (error) {
      console.error('Erro ao deletar personagem:', error);
      throw error;
    }
  };

  // --- ENVIAR MENSAGEM NO CHAT ---
  const sendChatMessage = async (text, type = 'public', targetId = null, targetName = null) => {
    if (!currentRoom?.id || !user) return;
    const messagesRef = collection(db, 'rooms', currentRoom.id, 'messages');
    await addDoc(messagesRef, {
      text,
      senderUid: user.uid,
      senderName: nickname,
      type,
      targetId,
      targetName,
      timestamp: serverTimestamp()
    });
  };

  // --- LIMPAR CHAT (PARA O MESTRE) ---
  const clearChat = async () => {
    if (!currentRoom?.id || !isHost) return false;
    
    try {
      // 1. Busca todas as mensagens da sala
      const messagesRef = collection(db, 'rooms', currentRoom.id, 'messages');
      const snapshot = await getDocs(messagesRef);
      
      if (snapshot.empty) return true;

      // 2. Cria um lote de deleção
      const batch = writeBatch(db);
      
      snapshot.docs.forEach((doc) => {
        batch.delete(doc.ref);
      });

      // 3. Executa a deleção em massa
      await batch.commit();
      return true;
    } catch (error) {
      console.error("Erro ao limpar chat:", error);
      return false;
    }
  };

  // --- LISTENERS ---
  useEffect(() => {
    if (!currentRoom?.id) return;

    // Listener 1: Dados da Sala
    const roomRef = doc(db, 'rooms', currentRoom.id);
    const unsubRoom = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        const roomData = snapshot.data();
        setCurrentRoom(prev => ({ ...prev, ...roomData })); 

        if (!roomData.hostUid) {
          setCurrentRoom(null);
          setIsHost(false);
        }
      } else {
        setCurrentRoom(null);
        setIsHost(false);
      }
    });

    // Listener 2: Subcoleção de Tokens
    const playersRef = collection(db, 'rooms', currentRoom.id, 'players');
    const unsubPlayers = onSnapshot(playersRef, (snapshot) => {
        const tokensList = snapshot.docs.map(d => ({
            ...d.data(),
            uid: d.id
        }));
        setRoomPlayers(tokensList);
    });

    return () => {
        unsubRoom();
        unsubPlayers();
    };
  }, [currentRoom?.id]);

  // --- EXPORTAR TUDO ---
  const value = {
    currentRoom, 
    currentCharacter, 
    characters, 
    roomPlayers, 
    isHost,
    createRoom, 
    joinRoom, 
    leaveRoom, 
    removePlayer, 
    moveToken, 
    addMonster,
    saveCharacter, 
    loadCharacters, 
    loadCharacter, 
    deleteCharacter,
    setCurrentCharacter, 
    sendChatMessage,
    clearChat // 👈 EXPORTANDO A NOVA FUNÇÃO
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};