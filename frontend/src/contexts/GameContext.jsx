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
  const [roomPlayers, setRoomPlayers] = useState([]);
  const [isHost, setIsHost] = useState(false);

  const generateRoomCode = () => Math.floor(100000 + Math.random() * 900000).toString();

  // Cria a sala já definindo uma posição padrão (50%, 50%)
  const createRoom = async (characterId = null, hostAvatar = '', hostAvatarPos = 50) => {
    if (!user) throw new Error('Usuário não autenticado');

    const roomCode = generateRoomCode();
    const roomData = {
      hostUid: user.uid,
      hostNickname: nickname,
      hostAvatar: hostAvatar,
      roomCode,
      players: [{ 
        uid: user.uid, 
        nickname, 
        characterId, 
        isHost: true,
        avatar: hostAvatar,
        avatarPositionY: hostAvatarPos,
        x: 50, y: 50 // Posição Inicial (Centro)
      }],
      createdAt: serverTimestamp(),
      activeHandout: null,
      clues: []
    };

    const roomRef = doc(collection(db, 'rooms'), roomCode);
    await setDoc(roomRef, roomData);
    setCurrentRoom({ id: roomCode, ...roomData });
    setIsHost(true);
    return roomCode;
  };

  const joinRoom = async (roomCode, characterId) => {
    if (!user) throw new Error('Usuário não autenticado');

    const roomRef = doc(db, 'rooms', roomCode);
    const roomSnap = await getDoc(roomRef);

    if (!roomSnap.exists()) {
      throw new Error('Mesa não encontrada');
    }

    const roomData = roomSnap.data();
    const playerExists = roomData.players.some(p => p.uid === user.uid);

    if (!playerExists) {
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

      // Adiciona o jogador com uma posição levemente aleatória perto do centro
      const updatedPlayers = [
        ...roomData.players,
        { 
            uid: user.uid, 
            nickname, 
            characterId, 
            characterName, 
            profilePicture, 
            avatarPositionY,
            isHost: false,
            x: 50 + (Math.random() * 20 - 10), 
            y: 50 + (Math.random() * 20 - 10)
        }
      ];
      await updateDoc(roomRef, { players: updatedPlayers });
    }

    setCurrentRoom({ id: roomCode, ...roomData });
    setIsHost(roomData.hostUid === user.uid);
    return roomCode;
  };

  const leaveRoom = async () => {
    if (!currentRoom || !user) return;
    const roomRef = doc(db, 'rooms', currentRoom.id);
    if (isHost) {
      await deleteDoc(roomRef);
    } else {
      const updatedPlayers = currentRoom.players.filter(p => p.uid !== user.uid);
      await updateDoc(roomRef, { players: updatedPlayers });
    }
    setCurrentRoom(null);
    setIsHost(false);
  };

  const removePlayer = async (targetUid) => {
    if (!currentRoom || !isHost) return;
    const roomRef = doc(db, 'rooms', currentRoom.id);
    const updatedPlayers = roomPlayers.filter(p => p.uid !== targetUid);
    await updateDoc(roomRef, { players: updatedPlayers });
  };

  // --- MOVER TOKEN ---
  const moveToken = async (uid, x, y) => {
    if (!currentRoom) return;
    
    // 1. Atualiza localmente primeiro (Otimista)
    const newPlayers = roomPlayers.map(p => {
        if (p.uid === uid) return { ...p, x, y };
        return p;
    });
    setRoomPlayers(newPlayers);

    // 2. Salva no banco
    const roomRef = doc(db, 'rooms', currentRoom.id);
    await updateDoc(roomRef, { players: newPlayers });
  };
  // --------------------------------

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

  // ATUALIZADO: Recebe targetName
  const sendChatMessage = async (text, type = 'public', targetId = null, targetName = null) => {
    if (!currentRoom?.id || !user) return;
    const messagesRef = collection(db, 'rooms', currentRoom.id, 'messages');
    await addDoc(messagesRef, {
      text,
      senderUid: user.uid,
      senderName: nickname,
      type, // 'public', 'private', 'roll', 'system'
      targetId,
      targetName, // NOVO CAMPO
      timestamp: serverTimestamp()
    });
  };

  useEffect(() => {
    if (!currentRoom?.id) return;
    const roomRef = doc(db, 'rooms', currentRoom.id);
    const unsubscribe = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        const roomData = snapshot.data();
        setCurrentRoom({ id: snapshot.id, ...roomData });
        // Atualiza a lista de jogadores (que contém as posições X/Y)
        setRoomPlayers(roomData.players || []);

        if (!roomData.hostUid) {
          setCurrentRoom(null);
          setIsHost(false);
        }
      } else {
        setCurrentRoom(null);
        setIsHost(false);
      }
    });
    return unsubscribe;
  }, [currentRoom?.id]);

  const value = {
    currentRoom, currentCharacter, characters, roomPlayers, isHost,
    createRoom, joinRoom, leaveRoom, removePlayer, moveToken,
    saveCharacter, loadCharacters, loadCharacter, setCurrentCharacter, sendChatMessage
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};