// src/utils/imageUtils.js

/**
 * Função que recebe um Arquivo de Imagem (do input do computador),
 * diminui ele para 300px e deixa leve para o banco de dados.
 */
export const compressImage = (file) => {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject("Nenhum arquivo fornecido");
            return;
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);
        
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;
            
            img.onload = () => {
                const canvas = document.createElement('canvas');
                
                // Configuração de Tamanho (300px é perfeito para tokens)
                const MAX_WIDTH = 300; 
                const scaleSize = MAX_WIDTH / img.width;
                const width = (img.width > MAX_WIDTH) ? MAX_WIDTH : img.width;
                const height = (img.width > MAX_WIDTH) ? img.height * scaleSize : img.height;

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                // Fundo branco para garantir que imagens transparentes não fiquem pretas no JPEG
                ctx.fillStyle = "#FFFFFF";
                ctx.fillRect(0, 0, width, height);
                
                ctx.drawImage(img, 0, 0, width, height);
                
                // Converte para JPEG com qualidade baixa (0.7) para ficar leve (<50kb)
                const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                resolve(dataUrl);
            };
            
            img.onerror = (err) => reject(err);
        };
        
        reader.onerror = (err) => reject(err);
    });
};