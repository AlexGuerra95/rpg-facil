export const SFX = {
  // Links diretos para efeitos sonoros (Hospedados externamente para não pesar o app)
  ROLL: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3',
  CHAT: 'https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3',
  JOIN: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3'
};

export const playSound = (soundUrl, volume = 0.5) => {
  try {
    const audio = new Audio(soundUrl);
    audio.volume = volume;
    audio.play().catch(e => console.log("Áudio bloqueado (interação necessária)"));
  } catch (error) {
    console.error("Erro ao tocar som:", error);
  }
};