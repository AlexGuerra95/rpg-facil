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
  serverTimestamp
} from 'firebase/firestore';
import { useAuth } from './AuthContext';

const GameContext = createContext({});

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
  const { user, nickname } = useAuth();
  const [currentRoom, setCurrentRoom] = useState(null);
  const [currentCharacter, setCurrentCharacter] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [roomPlayers, setRoomPlayers] = useState([]); // Contém Jogadores E Monstros
  const [isHost, setIsHost] = useState(false);

  const generateRoomCode = () => Math.floor(100000 + Math.random() * 900000).toString();

  // --- CRIAR SALA (Refatorado para Subcoleção) ---
  const createRoom = async (characterId = null, hostAvatar = '', hostAvatarPos = 50) => {
    if (!user) throw new Error('Usuário não autenticado');

    const roomCode = generateRoomCode();
    
    // 1. Cria a SALA (Apenas metadados, sem a lista pesada de players)
    const roomData = {
      hostUid: user.uid,
      hostNickname: nickname,
      roomCode,
      createdAt: serverTimestamp(),
      activeHandout: null,
      clues: []
      // Removemos 'players' array daqui para economizar espaço
    };

    const roomRef = doc(collection(db, 'rooms'), roomCode);
    await setDoc(roomRef, roomData);

    // 2. Adiciona o HOST na subcoleção 'players'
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

  // --- ENTRAR NA SALA (Refatorado) ---
  const joinRoom = async (roomCode, characterId) => {
    if (!user) throw new Error('Usuário não autenticado');

    const roomRef = doc(db, 'rooms', roomCode);
    const roomSnap = await getDoc(roomRef);

    if (!roomSnap.exists()) {
      throw new Error('Mesa não encontrada');
    }

    const roomData = roomSnap.data();

    // Verifica se o jogador JÁ existe na subcoleção
    const playerRef = doc(db, 'rooms', roomCode, 'players', user.uid);
    const playerSnap = await getDoc(playerRef);

    if (!playerSnap.exists()) {
      // Se não existe, prepara os dados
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

      // Salva o jogador na subcoleção (Documento separado = Limite de 1MB renovado)
      await setDoc(playerRef, {
            uid: user.uid, 
            nickname, 
            characterId, 
            characterName, 
            profilePicture, 
            avatarPositionY,
            isHost: false,
            isMonster: false,
            x: 50 + (Math.random() * 20 - 10), 
            y: 50 + (Math.random() * 20 - 10)
      });
    }

    setCurrentRoom({ id: roomCode, ...roomData });
    setIsHost(roomData.hostUid === user.uid);
    return roomCode;
  };

  // --- NOVO: ADICIONAR MONSTRO ---
  // Salva na mesma subcoleção 'players' para aproveitar o moveToken e a renderização
  const addMonster = async (monsterData, x = 50, y = 50) => {
    if (!currentRoom || !isHost) return;

    // Gera um ID único para o monstro
    const monsterId = `monster_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    // Cria documento na subcoleção
    const monsterRef = doc(db, 'rooms', currentRoom.id, 'players', monsterId);

    await setDoc(monsterRef, {
      uid: monsterId,          // Usamos o ID do monstro como UID para o sistema de movimento
      nickname: monsterData.name || 'Criatura',
      characterId: monsterData.id || 'npc_generico',
      isMonster: true,         // Flag para diferenciar de players
      isHost: false,
      profilePicture: monsterData.image || null, // Base64 ou URL
      avatarPositionY: 20,
      x, 
      y,
      // Dados extras de combate (Opcional, mas útil)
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
      // Se for host, deleta a sala (Firebase não deleta subcoleções automaticamente, mas remove a entrada)
      await deleteDoc(roomRef);
    } else {
      // Se for jogador, deleta apenas seu documento na subcoleção
      const playerRef = doc(db, 'rooms', currentRoom.id, 'players', user.uid);
      await deleteDoc(playerRef);
    }
    setCurrentRoom(null);
    setIsHost(false);
  };

  // --- REMOVER JOGADOR OU MONSTRO ---
  const removePlayer = async (targetUid) => {
    if (!currentRoom || !isHost) return;
    // Deleta o documento específico (funciona para players e monstros)
    const playerRef = doc(db, 'rooms', currentRoom.id, 'players', targetUid);
    await deleteDoc(playerRef);
  };

  // --- MOVER TOKEN (Otimizado) ---
  const moveToken = async (uid, x, y) => {
    if (!currentRoom) return;
    
    // 1. Atualiza localmente (Feedback instantâneo)
    setRoomPlayers(prev => prev.map(p => {
        if (p.uid === uid) return { ...p, x, y };
        return p;
    }));

    // 2. Salva APENAS no documento daquele token (Leve e rápido)
    const playerRef = doc(db, 'rooms', currentRoom.id, 'players', uid);
    await updateDoc(playerRef, { x, y });
  };
  
  // --- FUNÇÕES DE PERSONAGEM (Mantidas) ---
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

  const loadCharacters = async () => {
    if (!user) return [];
    const q = query(collection(db, 'characters'), where('ownerUid', '==', user.uid));
    const querySnapshot = await getDocs(q);
    const chars = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setCharacters(chars);
    return chars;
  };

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

  // --- LISTENERS (O Segredo da Performance) ---
  useEffect(() => {
    if (!currentRoom?.id) return;

    // Listener 1: Dados da Sala (Metadados leves)
    const roomRef = doc(db, 'rooms', currentRoom.id);
    const unsubRoom = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        const roomData = snapshot.data();
        setCurrentRoom(prev => ({ ...prev, ...roomData })); 

        if (!roomData.hostUid) { // Sala deletada
          setCurrentRoom(null);
          setIsHost(false);
        }
      } else {
        setCurrentRoom(null);
        setIsHost(false);
      }
    });

    // Listener 2: Subcoleção de Tokens (Players + Monstros)
    const playersRef = collection(db, 'rooms', currentRoom.id, 'players');
    const unsubPlayers = onSnapshot(playersRef, (snapshot) => {
        const tokensList = snapshot.docs.map(d => ({
            ...d.data(),
            uid: d.id // Garante que o UID vem do ID do documento
        }));
        setRoomPlayers(tokensList);
    });

    return () => {
        unsubRoom();
        unsubPlayers();
    };
  }, [currentRoom?.id]);

  const value = {
    currentRoom, currentCharacter, characters, roomPlayers, isHost,
    createRoom, joinRoom, leaveRoom, removePlayer, moveToken, addMonster,
    saveCharacter, loadCharacters, loadCharacter, setCurrentCharacter, sendChatMessage
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};