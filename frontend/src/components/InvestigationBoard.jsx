import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Search, X, ZoomIn } from 'lucide-react';

const InvestigationBoard = ({ isOpen, onClose, clues = [] }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-5xl w-[95vw] h-[80vh] flex flex-col" data-testid="investigation-board">
        <DialogHeader className="border-b border-[#2a2a2a] pb-4">
          <DialogTitle className="text-2xl text-white flex items-center gap-2" style={{ fontFamily: 'EB Garamond, serif' }}>
            <Search className="w-6 h-6 text-[#facc15]" />
            Mural de Investigação
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-4">
          {clues.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4 opacity-50">
              <Search className="w-16 h-16" />
              <p>Nenhuma pista coletada ainda...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {clues.map((clue, index) => {
                // Suporte para formato antigo (string) e novo (objeto)
                const imageUrl = typeof clue === 'string' ? clue : clue.url;
                const title = typeof clue === 'string' ? `Evidência #${index + 1}` : clue.title;

                return (
                  <Card 
                    key={index} 
                    className="bg-[#0f0f0f] border-[#2a2a2a] overflow-hidden group cursor-pointer hover:border-[#facc15] transition-all relative"
                    onClick={() => setSelectedImage(imageUrl)}
                  >
                    <div className="aspect-square relative">
                      <img 
                        src={imageUrl} 
                        alt={title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <ZoomIn className="text-white w-8 h-8" />
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <p className="text-sm text-gray-300 text-center font-bold truncate" title={title}>
                        {title}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </DialogContent>

      {/* Modal de Zoom da Imagem */}
      {selectedImage && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-4 right-4 text-white hover:text-red-500">
            <X className="w-8 h-8" />
          </button>
          <img 
            src={selectedImage} 
            alt="Evidência Detalhada" 
            className="max-w-full max-h-[90vh] object-contain rounded shadow-2xl border border-[#2a2a2a]"
          />
        </div>
      )}
    </Dialog>
  );
};

export default InvestigationBoard;