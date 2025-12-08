import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Users, ZoomIn, ZoomOut, Maximize, Skull, MousePointer2, User, Settings, X } from 'lucide-react';
import { ConditionOverlay } from './ConditionBadges';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebase';
import { doc, updateDoc, getDoc, onSnapshot } from 'firebase/firestore'; 
import { Button } from './ui/button';
import { toast } from 'sonner';

// --- TOKEN MINIATURA (ESTILO STANDEE / PEÇA DE TABULEIRO) ---
const TableToken = ({ player, x, y, isDragging, onMouseDown, onUpdateToken, mapScale = 1 }) => {
    const { user } = useAuth();
    const { isHost } = useGame();
    
    const canControl = isHost || (user?.uid === player.uid);
    const canResize = isHost; 

    const [showControls, setShowControls] = useState(false);
    const [localSize, setLocalSize] = useState(player.tokenSize || 1);

    const [liveData, setLiveData] = useState({
        avatar: player.avatar || player.profilePicture,
        conditions: player.conditions || [],
        name: player.nickname
    });

    useEffect(() => {
        setLocalSize(player.tokenSize || 1);
    }, [player.tokenSize]);

    useEffect(() => {
        if (!player.characterId || player.isMonster) {
            setLiveData({
                avatar: player.avatar || player.profilePicture,
                conditions: player.conditions || [],
                name: player.nickname
            });
            return;
        }
        const unsub = onSnapshot(doc(db, 'characters', player.characterId), (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                setLiveData(prev => ({
                    ...prev,
                    avatar: data.profilePicture || prev.avatar,
                    conditions: data.conditions || [],
                }));
            }
        });
        return unsub;
    }, [player.characterId, player.isMonster]);

    const imageUrl = liveData.avatar;
    
    // Escala ajustada para o token não ficar gigante
    const finalScale = ((1 / mapScale) * (isDragging ? 1.4 : 1.2)) * localSize;

    const handleRightClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (canResize) {
            setShowControls(!showControls);
        }
    };

    const handleSizeChange = (e) => {
        const newSize = parseFloat(e.target.value);
        setLocalSize(newSize);
    };

    const saveSize = async () => {
        if (localSize !== player.tokenSize) {
            onUpdateToken(player.uid, { tokenSize: localSize });
        }
    };

    return (
        <div
            onPointerDown={(e) => {
                e.stopPropagation();
                if(canControl && e.button === 0) onMouseDown(e, player); 
            }}
            onContextMenu={handleRightClick}
            className={`absolute flex flex-col items-center group transition-transform duration-100 ease-out ${isDragging ? 'z-50 cursor-grabbing' : 'z-10 cursor-grab'}`}
            style={{ 
                left: `${x}%`, 
                top: `${y}%`, 
                // EFEITO "STANDEE" (Peça em pé):
                // translate(-50%, -90%): Pés ancorados no chão.
                // perspective(600px) rotateX(-15deg): Leve inclinação para trás para encarar a câmera
                transform: `translate(-50%, -90%) scale(${finalScale}) perspective(600px) rotateX(-15deg)`,
                transformOrigin: 'bottom center',
                width: 'auto', 
                height: '100px', // Altura reduzida para ficar proporcional ao grid padrão
                touchAction: 'none',
                pointerEvents: 'auto',
                zIndex: Math.floor(y) + (showControls ? 100 : 0)
            }}
        >
            {/* --- PAINEL DE CONTROLE DO MESTRE --- */}
            {showControls && (
                <div 
                    className="absolute -top-14 bg-[#1a1a1a] border border-[#facc15] p-2 rounded shadow-xl flex flex-col gap-1 w-32 z-[100]"
                    onPointerDown={(e) => e.stopPropagation()} 
                >
                    <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase">
                        <span>Tamanho</span>
                        <X size={12} className="cursor-pointer hover:text-white" onClick={(e) => { e.stopPropagation(); setShowControls(false); }}/>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-white text-xs font-bold">{localSize.toFixed(1)}x</span>
                        <input type="range" min="0.5" max="4" step="0.1" value={localSize} onChange={handleSizeChange} onMouseUp={saveSize} onTouchEnd={saveSize} className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-[#facc15]"/>
                    </div>
                </div>
            )}

            {/* IMAGEM DO TOKEN */}
            <div className="relative h-full flex items-end justify-center">
                {imageUrl ? (
                    <img 
                        src={imageUrl} 
                        alt={liveData.name}
                        // Sombra de contato forte para "colar" no chão
                        className={`h-full w-auto object-contain pointer-events-none select-none 
                            drop-shadow-[0_5px_3px_rgba(0,0,0,0.8)] 
                            ${player.isMonster ? 'brightness-75 sepia-[.5] hue-rotate-[-30deg]' : ''}`}
                        style={{ backgroundColor: 'transparent' }}
                    />
                ) : (
                    <User size={48} className="text-gray-500 drop-shadow-lg mb-2" />
                )}
                {/* Aura de base apenas para o Mestre */}
                {player.isHost && <div className="absolute -bottom-1 w-8 h-2 bg-[#facc15]/50 blur-md rounded-[100%] -z-10 transform rotateX(40deg)"></div>}
            </div>
            
            {player.isHost && (
                <div className="absolute -top-6 text-lg drop-shadow-md animate-bounce pointer-events-none z-20">👑</div>
            )}
            
            <div className="absolute bottom-1 -right-4 pointer-events-none z-20 scale-75 origin-bottom-left">
                <ConditionOverlay conditions={liveData.conditions} />
            </div>

            {player.stats && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-900 rounded-full overflow-hidden border border-black/50 z-20 shadow-sm">
                    <div className="h-full bg-red-600 transition-all duration-300" style={{ width: `${Math.min(100, ((player.stats.pv || 0) / (player.stats.maxPv || player.stats.pv || 1)) * 100)}%` }} />
                </div>
            )}

            <div className="absolute -bottom-6 flex justify-center pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="text-[9px] font-bold text-white bg-black/80 px-2 py-px rounded backdrop-blur-md border border-white/10 truncate shadow-md whitespace-nowrap">
                    {liveData.name}
                </span>
            </div>
        </div>
    );
};

// --- MESA TÁTICA ---
const TableView = ({ players = [], mapSettings }) => {
  const { moveToken, isHost, currentRoom } = useGame();
  const { user } = useAuth();
  
  const containerRef = useRef(null);
  const worldRef = useRef(null);
  
  const [draggingId, setDraggingId] = useState(null);
  const [localPositions, setLocalPositions] = useState({});
  
  // Viewport
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 });
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });
  const [isCentered, setIsCentered] = useState(false); // Flag para controlar primeira centralização

  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const hasMap = !!mapSettings?.url;
  const showGrid = mapSettings?.showGrid ?? true;
  const gridOpacity = mapSettings?.gridOpacity || 0.2;
  const gridColor = mapSettings?.gridColor || '#ffffff';

  const gridStyle = {
      backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
      backgroundSize: '50px 50px', 
      opacity: gridOpacity
  };

  useEffect(() => {
    const newPos = {};
    players.forEach(p => { if (p.uid !== draggingId) newPos[p.uid] = { x: p.x || 50, y: p.y || 50 }; });
    setLocalPositions(prev => ({ ...prev, ...newPos }));
  }, [players, draggingId]);

  const handleUpdateToken = async (uid, updates) => {
      if (!currentRoom?.id) return;
      try {
          const roomRef = doc(db, 'rooms', currentRoom.id);
          const roomSnap = await getDoc(roomRef);
          if (roomSnap.exists()) {
              const currentPlayers = roomSnap.data().players || [];
              const updatedPlayers = currentPlayers.map(p => p.uid === uid ? { ...p, ...updates } : p);
              await updateDoc(roomRef, { players: updatedPlayers });
          }
      } catch (error) { toast.error("Erro ao atualizar token"); }
  };

  // --- FUNÇÃO DE CENTRALIZAR REAL (CENTRALIZA A VIEW, NÃO O MAPA) ---
  const centerMap = (width, height) => {
      if (!containerRef.current) return;
      
      const containerW = containerRef.current.clientWidth;
      const containerH = containerRef.current.clientHeight;
      
      const mapW = width || mapDimensions.width;
      const mapH = height || mapDimensions.height;

      if (!mapW || !mapH) return;

      // O cálculo correto para centralizar um conteúdo absoluto dentro de um container relativo:
      // Posição X = (LarguraContainer - LarguraConteúdo) / 2
      const newX = (containerW - mapW) / 2;
      const newY = (containerH - mapH) / 2;
      
      setView({ x: newX, y: newY, scale: 1 });
  };

  // Dispara quando a imagem carrega
  const handleImageLoad = (e) => {
      const { naturalWidth, naturalHeight } = e.target;
      setMapDimensions({ width: naturalWidth, height: naturalHeight });
      
      // Só centraliza automaticamente na primeira vez
      if (!isCentered) {
          centerMap(naturalWidth, naturalHeight);
          setIsCentered(true);
      }
  };

  useEffect(() => {
      const container = containerRef.current;
      if (!container) return;
      const handleWheel = (e) => {
          e.preventDefault(); e.stopPropagation();
          const zoomFactor = 0.001;
          const nextScale = view.scale * (1 - e.deltaY * zoomFactor);
          const clampedScale = Math.min(Math.max(0.1, nextScale), 5);
          setView(prev => ({ ...prev, scale: clampedScale }));
      };
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
  }, [view.scale]); 

  const handleMapPointerDown = (e) => {
      if (draggingId) return; 
      e.preventDefault(); 
      setIsPanning(true);
      setPanStart({ x: e.clientX - view.x, y: e.clientY - view.y });
  };

  const handleMapPointerMove = (e) => {
      if (!isPanning) return;
      e.preventDefault();
      setView(prev => ({ ...prev, x: e.clientX - panStart.x, y: e.clientY - panStart.y }));
  };

  const handleMapPointerUp = () => setIsPanning(false);

  const handleTokenPointerDown = (e, player) => {
    const canControl = isHost || (user?.uid === player.uid);
    if (!canControl) return;
    setDraggingId(player.uid);
  };

  const handleTokenPointerMove = (e) => {
    if (!draggingId || !worldRef.current) return;
    e.preventDefault(); e.stopPropagation(); 
    const mapContainer = worldRef.current.firstChild; 
    if(!mapContainer) return;
    const rect = mapContainer.getBoundingClientRect();
    if (rect.width === 0) return;
    const deltaX = e.movementX / view.scale;
    const deltaY = e.movementY / view.scale;
    const percentX = (deltaX / rect.width) * 100 * view.scale; 
    const percentY = (deltaY / rect.height) * 100 * view.scale;
    setLocalPositions(prev => {
        const current = prev[draggingId] || { x: 50, y: 50 };
        return { ...prev, [draggingId]: { x: current.x + percentX, y: current.y + percentY } };
    });
  };

  const handleTokenPointerUp = () => {
    if (draggingId) {
        const pos = localPositions[draggingId];
        if (pos) moveToken(draggingId, pos.x, pos.y);
        setDraggingId(null);
    }
  };

  useEffect(() => {
      const handleGlobalMove = (e) => { if (isPanning) handleMapPointerMove(e); if (draggingId) handleTokenPointerMove(e); };
      const handleGlobalUp = () => { if (isPanning) handleMapPointerUp(); if (draggingId) handleTokenPointerUp(); };
      if (isPanning || draggingId) {
          window.addEventListener('pointermove', handleGlobalMove); window.addEventListener('pointerup', handleGlobalUp); window.addEventListener('touchend', handleGlobalUp);
      }
      return () => {
          window.removeEventListener('pointermove', handleGlobalMove); window.removeEventListener('pointerup', handleGlobalUp); window.removeEventListener('touchend', handleGlobalUp);
      };
  }, [isPanning, draggingId, view, panStart, localPositions]); 

  return (
    <Card className="bg-[#1a1a1a]/90 backdrop-blur-md border-[#2a2a2a]" data-testid="table-view">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#b91c1c]" />
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'EB Garamond, serif' }}>Mesa Tática</h2>
            </div>
            <div className="flex gap-2 items-center">
                <div className="text-[10px] text-gray-500 hidden md:block mr-2">Mestre: Botão Direito no token p/ tamanho</div>
                <div className="flex gap-1 bg-black/30 p-1 rounded-lg">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white border border-white/10" onClick={() => setView(p => ({ ...p, scale: Math.max(0.1, p.scale - 0.2) }))}><ZoomOut size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white border border-white/10" onClick={() => centerMap()} title="Centralizar Mapa"><Maximize size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white border border-white/10" onClick={() => setView(p => ({ ...p, scale: Math.min(5, p.scale + 0.2) }))}><ZoomIn size={16} /></Button>
                </div>
            </div>
        </div>

        <div 
            ref={containerRef}
            onPointerDown={handleMapPointerDown}
            onContextMenu={(e) => e.preventDefault()}
            className={`relative w-full h-[400px] md:h-[600px] bg-[#0f0f0f] rounded-lg border-4 border-[#2a2a2a] overflow-hidden shadow-inner touch-none ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
            <div 
                ref={worldRef} 
                className="absolute origin-center will-change-transform"
                style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`, transition: isPanning || draggingId ? 'none' : 'transform 0.2s ease-out' }}
            >
                <div className="relative inline-block shadow-2xl">
                    {hasMap ? (
                        <img 
                            src={mapSettings.url} 
                            alt="Mapa" 
                            draggable={false}
                            onLoad={handleImageLoad}
                            className="block max-w-none pointer-events-none select-none"
                            style={{ minWidth: '100px' }} // Permite que a imagem seja pequena se necessário
                        />
                    ) : (
                        <div className="w-[1920px] h-[1080px] bg-[#1a1a1a] flex items-center justify-center opacity-20">
                            <div className="w-96 h-96 rounded-full border-8 border-white/10"></div>
                        </div>
                    )}

                    {showGrid && <div className="absolute inset-0 pointer-events-none z-0" style={gridStyle}></div>}

                    {players.map((player) => {
                        const pos = localPositions[player.uid] || { x: 50, y: 50 };
                        return (
                            <TableToken 
                                key={player.uid} 
                                player={player} 
                                x={pos.x} 
                                y={pos.y} 
                                isDragging={draggingId === player.uid}
                                onMouseDown={handleTokenPointerDown}
                                onUpdateToken={handleUpdateToken}
                                mapScale={view.scale} 
                            />
                        );
                    })}
                </div>
            </div>

            <div className="absolute bottom-2 right-2 bg-black/70 text-[10px] text-gray-400 px-2 py-1 rounded pointer-events-none flex items-center gap-2 border border-white/10 z-50">
                <MousePointer2 size={10} /> Scroll: Zoom | Arrastar Fundo: Pan | Token: Mover | Dir: Tamanho
            </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TableView;