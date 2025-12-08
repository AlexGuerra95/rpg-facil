// Utilitário para comprimir imagens antes de salvar no Firestore
// Isso evita estourar o limite de 1MB do documento

export const compressImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        
        // Define o tamanho máximo (300px é suficiente para avatar)
        const MAX_WIDTH = 300;
        const scaleSize = MAX_WIDTH / img.width;
        const width = MAX_WIDTH;
        const height = img.height * scaleSize;

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Converte para JPEG com 70% de qualidade (reduz muito o tamanho)
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        resolve(compressedBase64);
      };
      
      img.onerror = (error) => reject(error);
    };
    
    reader.onerror = (error) => reject(error);
  });
};