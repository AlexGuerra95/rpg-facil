import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Card, CardContent } from './ui/card';
import { Users, ZoomIn, ZoomOut, Maximize, Skull, MousePointer2, User, Settings, X } from 'lucide-react';
import { ConditionOverlay } from './ConditionBadges';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebase';
import { doc, updateDoc, onSnapshot } from 'firebase/firestore'; 
import { Button } from './ui/button';
import { toast } from 'sonner';

// --- COMPONENTE DO MENU DE TAMANHO (RENDERIZADO VIA PORTAL) ---
const TokenSizeMenu = ({ position, size, onSizeChange, onClose }) => {
    const menuRef = useRef(null);
    const [localSize, setLocalSize] = useState(size);
    const [adjustedPosition, setAdjustedPosition] = useState(position);

    useEffect(() => {
        setLocalSize(size);
    }, [size]);

    useEffect(() => {
        if (menuRef.current) {
            const rect = menuRef.current.getBoundingClientRect();
            const padding = 10;
            let newX = position.x;
            let newY = position.y;

            if (newX + rect.width / 2 > window.innerWidth - padding) {
                newX = window.innerWidth - rect.width / 2 - padding;
            }
            if (newX - rect.width / 2 < padding) {
                newX = rect.width / 2 + padding;
            }
            if (newY < padding) {
                newY = padding;
            }
            if (newY + rect.height > window.innerHeight - padding) {
                newY = window.innerHeight - rect.height - padding;
            }

            setAdjustedPosition({ x: newX, y: newY });
        }
    }, [position]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                onClose();
            }
        };
        
        const timeoutId = setTimeout(() => {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);
        }, 100);

        return () => {
            clearTimeout(timeoutId);
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [onClose]);

    const handleSliderChange = (e) => {
        const newSize = parseFloat(e.target.value);
        setLocalSize(newSize);
    };

    const handleSliderRelease = () => {
        onSizeChange(localSize);
    };

    const handlePresetClick = (preset) => {
        setLocalSize(preset);
        onSizeChange(preset);
    };

    return createPortal(
        <div 
            ref={menuRef}
            className="fixed bg-[#1a1a1a] border-2 border-[#facc15] p-3 rounded-lg shadow-2xl z-[99999]"
            style={{ 
                left: adjustedPosition.x,
                top: adjustedPosition.y,
                transform: 'translate(-50%, 0)',
                width: '160px',
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
        >
            <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Tamanho</span>
                <X 
                    size={14} 
                    className="cursor-pointer text-gray-400 hover:text-white transition-colors" 
                    onClick={onClose}
                />
            </div>
            
            <div className="flex items-center gap-2 mb-2">
                <span className="text-white text-sm font-bold w-[40px]">{localSize.toFixed(1)}x</span>
                <input 
                    type="range" 
                    min="0.3" 
                    max="5" 
                    step="0.1" 
                    value={localSize} 
                    onChange={handleSliderChange}
                    onMouseUp={handleSliderRelease}
                    onTouchEnd={handleSliderRelease}
                    className="flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-[#facc15]"
                    style={{ minWidth: '60px', maxWidth: '80px' }}
                />
            </div>

            <div className="flex gap-1">
                {[0.5, 1, 2, 3, 4].map((preset) => (
                    <button
                        key={preset}
                        onClick={() => handlePresetClick(preset)}
                        className={`flex-1 text-[10px] py-1 rounded transition-colors ${
                            Math.abs(localSize - preset) < 0.05 
                                ? 'bg-[#facc15] text-black font-bold' 
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                    >
                        {preset}x
                    </button>
                ))}
            </div>
        </div>,
        document.body
    );
};

// --- TOKEN MINIATURA ---
const TableToken = ({ player, x, y, isDragging, onMouseDown, onUpdateToken, mapScale = 1, isStreamMode = false }) => {
    const { user } = useAuth();
    const { isHost } = useGame();
    
    const canControl = isStreamMode ? false : (isHost || (user?.uid === player.uid));
    const canResize = isStreamMode ? false : isHost; 

    const [showControls, setShowControls] = useState(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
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
    const finalScale = ((1 / mapScale) * (isDragging ? 1.4 : 1.2)) * localSize;

    const handleRightClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (canResize) {
            setMenuPosition({ x: e.clientX, y: e.clientY - 80 });
            setShowControls(true);
        }
    };

    const handleSizeChange = (newSize) => {
        setLocalSize(newSize);
        onUpdateToken(player.uid, { tokenSize: newSize });
    };

    const closeMenu = () => {
        setShowControls(false);
    };

    return (
        <>
            <div
                onPointerDown={(e) => {
                    e.stopPropagation();
                    if(canControl && e.button === 0) onMouseDown(e, player); 
                }}
                onContextMenu={handleRightClick}
                className={`absolute flex flex-col items-center group transition-transform duration-100 ease-out ${isDragging ? 'z-50 cursor-grabbing' : 'z-10'} ${canControl ? 'cursor-grab' : 'cursor-default'}`}
                style={{ 
                    left: `${x}%`, 
                    top: `${y}%`, 
                    transform: `translate(-50%, -90%) scale(${finalScale}) perspective(600px) rotateX(-15deg)`,
                    transformOrigin: 'bottom center',
                    width: 'auto', 
                    height: '100px',
                    touchAction: 'none',
                    pointerEvents: isStreamMode ? 'none' : 'auto',
                    zIndex: Math.floor(y) + (showControls ? 100 : 0)
                }}
            >
                <div className="relative h-full flex items-end justify-center">
                    {imageUrl ? (
                        <img 
                            src={imageUrl} 
                            alt={liveData.name}
                            className={`h-full w-auto object-contain pointer-events-none select-none 
                                drop-shadow-[0_5px_3px_rgba(0,0,0,0.8)] 
                                ${player.isMonster ? 'brightness-75 sepia-[.5] hue-rotate-[-30deg]' : ''}`}
                            style={{ backgroundColor: 'transparent' }}
                        />
                    ) : (
                        <User size={48} className="text-gray-500 drop-shadow-lg mb-2" />
                    )}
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

                <div className={`absolute -bottom-6 flex justify-center pointer-events-none z-20 transition-opacity duration-200 ${isStreamMode ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    <span className="text-[9px] font-bold text-white bg-black/80 px-2 py-px rounded backdrop-blur-md border border-white/10 truncate shadow-md whitespace-nowrap">
                        {liveData.name}
                    </span>
                </div>

                {canResize && !isStreamMode && (
                    <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <div className="bg-[#facc15] rounded-full p-1">
                            <Settings size={10} className="text-black" />
                        </div>
                    </div>
                )}
            </div>

            {showControls && !isStreamMode && (
                <TokenSizeMenu
                    position={menuPosition}
                    size={localSize}
                    onSizeChange={handleSizeChange}
                    onClose={closeMenu}
                />
            )}
        </>
    );
};

// --- MESA TÁTICA ---
const TableView = ({ players = [], mapSettings, isStreamMode = false, syncedView = null }) => {
  const { moveToken, isHost, currentRoom } = useGame();
  const { user } = useAuth();
  
  const containerRef = useRef(null);
  const worldRef = useRef(null);
  
  const [draggingId, setDraggingId] = useState(null);
  const [localPositions, setLocalPositions] = useState({});
  
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 });
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });
  const [isCentered, setIsCentered] = useState(false);

  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const saveViewTimeoutRef = useRef(null);

  const hasMap = !!mapSettings?.url;
  const showGrid = mapSettings?.showGrid ?? true;
  const gridOpacity = mapSettings?.gridOpacity || 0.2;
  const gridColor = mapSettings?.gridColor || '#ffffff';

  const gridStyle = {
      backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
      backgroundSize: '50px 50px', 
      opacity: gridOpacity
  };

  // Converte view local (x, y, scale) para valores normalizados (centro em % do mapa)
  const viewToNormalized = useCallback((viewState, containerW, containerH, mapW, mapH) => {
    if (!mapW || !mapH) return null;
    
    // Qual ponto do mapa está no centro da tela?
    // Centro da tela em coordenadas do mapa = (containerCenter - offset) / scale
    const mapCenterX = (containerW / 2 - viewState.x) / viewState.scale;
    const mapCenterY = (containerH / 2 - viewState.y) / viewState.scale;
    
    // Converte para percentual do mapa (0-1)
    const centerXPercent = mapCenterX / mapW;
    const centerYPercent = mapCenterY / mapH;
    
    return {
      centerX: centerXPercent,
      centerY: centerYPercent,
      scale: viewState.scale,
      timestamp: Date.now()
    };
  }, []);

  // Converte valores normalizados de volta para view local
  const normalizedToView = useCallback((normalized, containerW, containerH, mapW, mapH) => {
    if (!normalized || !mapW || !mapH) return null;
    
    // Ponto do mapa que deve estar no centro (em pixels do mapa)
    const mapCenterX = normalized.centerX * mapW;
    const mapCenterY = normalized.centerY * mapH;
    
    // Calcula offset para colocar esse ponto no centro da tela
    const x = containerW / 2 - mapCenterX * normalized.scale;
    const y = containerH / 2 - mapCenterY * normalized.scale;
    
    return { x, y, scale: normalized.scale };
  }, []);

  // Salva view no Firebase (normalizada)
  const saveViewToFirebase = useCallback((newView) => {
    if (!isHost || !currentRoom?.id || isStreamMode) return;
    if (!containerRef.current || mapDimensions.width === 0) return;
    
    if (saveViewTimeoutRef.current) {
      clearTimeout(saveViewTimeoutRef.current);
    }
    
    saveViewTimeoutRef.current = setTimeout(async () => {
      try {
        const containerW = containerRef.current.clientWidth;
        const containerH = containerRef.current.clientHeight;
        
        const normalized = viewToNormalized(
          newView, 
          containerW, 
          containerH, 
          mapDimensions.width, 
          mapDimensions.height
        );
        
        if (normalized) {
          await updateDoc(doc(db, 'rooms', currentRoom.id), {
            mapView: normalized
          });
        }
      } catch (error) {
        console.error("Erro ao salvar view do mapa:", error);
      }
    }, 100);
  }, [isHost, currentRoom?.id, isStreamMode, mapDimensions, viewToNormalized]);

  useEffect(() => {
    return () => {
      if (saveViewTimeoutRef.current) {
        clearTimeout(saveViewTimeoutRef.current);
      }
    };
  }, []);

  // Aplica view sincronizada no modo stream
  useEffect(() => {
    if (!isStreamMode || !syncedView || !containerRef.current || mapDimensions.width === 0) return;
    
    const containerW = containerRef.current.clientWidth;
    const containerH = containerRef.current.clientHeight;
    
    const newView = normalizedToView(
      syncedView,
      containerW,
      containerH,
      mapDimensions.width,
      mapDimensions.height
    );
    
    if (newView) {
      setView(newView);
    }
  }, [syncedView, isStreamMode, mapDimensions, normalizedToView]);

  useEffect(() => {
    const newPos = {};
    players.forEach(p => { if (p.uid !== draggingId) newPos[p.uid] = { x: p.x || 50, y: p.y || 50 }; });
    setLocalPositions(prev => ({ ...prev, ...newPos }));
  }, [players, draggingId]);

  const handleUpdateToken = async (uid, updates) => {
      if (!currentRoom?.id || isStreamMode) return;
      try {
          const playerRef = doc(db, 'rooms', currentRoom.id, 'players', uid);
          await updateDoc(playerRef, updates);
      } catch (error) { 
          console.error("Erro ao atualizar token:", error);
          toast.error("Erro ao atualizar token"); 
      }
  };

  const centerMap = useCallback((width, height) => {
      if (!containerRef.current) return;
      
      const containerW = containerRef.current.clientWidth;
      const containerH = containerRef.current.clientHeight;
      
      const mapW = width || mapDimensions.width;
      const mapH = height || mapDimensions.height;

      if (!mapW || !mapH) return;

      if (isStreamMode && syncedView) return;

      // Calcula escala para caber o mapa inteiro
      const scaleX = containerW / mapW;
      const scaleY = containerH / mapH;
      const fitScale = Math.min(scaleX, scaleY, 1); // Não amplia além de 1

      const scaledW = mapW * fitScale;
      const scaledH = mapH * fitScale;
      
      const newX = (containerW - scaledW) / 2;
      const newY = (containerH - scaledH) / 2;
      const newView = { x: newX, y: newY, scale: fitScale };
      
      setView(newView);
      
      if (isHost && !isStreamMode) {
        saveViewToFirebase(newView);
      }
  }, [mapDimensions, isStreamMode, syncedView, isHost, saveViewToFirebase]);

  const handleImageLoad = (e) => {
      const { naturalWidth, naturalHeight } = e.target;
      setMapDimensions({ width: naturalWidth, height: naturalHeight });
      
      if (!isCentered && !syncedView) {
          // Aguarda um tick para garantir que o container está renderizado
          setTimeout(() => {
            centerMap(naturalWidth, naturalHeight);
            setIsCentered(true);
          }, 50);
      }
  };

  useEffect(() => {
      if (isStreamMode) return;
      
      const container = containerRef.current;
      if (!container) return;
      const handleWheel = (e) => {
          e.preventDefault(); e.stopPropagation();
          const zoomFactor = 0.001;
          const nextScale = view.scale * (1 - e.deltaY * zoomFactor);
          const clampedScale = Math.min(Math.max(0.1, nextScale), 5);
          const newView = { ...view, scale: clampedScale };
          setView(newView);
          
          if (isHost) {
            saveViewToFirebase(newView);
          }
      };
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
  }, [view, isStreamMode, isHost, saveViewToFirebase]); 

  const handleMapPointerDown = (e) => {
      if (isStreamMode) return;
      if (draggingId) return; 
      e.preventDefault(); 
      setIsPanning(true);
      setPanStart({ x: e.clientX - view.x, y: e.clientY - view.y });
  };

  const handleMapPointerMove = (e) => {
      if (isStreamMode) return;
      if (!isPanning) return;
      e.preventDefault();
      const newView = { ...view, x: e.clientX - panStart.x, y: e.clientY - panStart.y };
      setView(newView);
      
      if (isHost) {
        saveViewToFirebase(newView);
      }
  };

  const handleMapPointerUp = () => setIsPanning(false);

  const handleTokenPointerDown = (e, player) => {
    if (isStreamMode) return;
    const canControl = isHost || (user?.uid === player.uid);
    if (!canControl) return;
    setDraggingId(player.uid);
  };

  const handleTokenPointerMove = (e) => {
    if (isStreamMode) return;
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
    if (isStreamMode) return;
    if (draggingId) {
        const pos = localPositions[draggingId];
        if (pos) moveToken(draggingId, pos.x, pos.y);
        setDraggingId(null);
    }
  };

  useEffect(() => {
      if (isStreamMode) return;
      
      const handleGlobalMove = (e) => { if (isPanning) handleMapPointerMove(e); if (draggingId) handleTokenPointerMove(e); };
      const handleGlobalUp = () => { if (isPanning) handleMapPointerUp(); if (draggingId) handleTokenPointerUp(); };
      if (isPanning || draggingId) {
          window.addEventListener('pointermove', handleGlobalMove); window.addEventListener('pointerup', handleGlobalUp); window.addEventListener('touchend', handleGlobalUp);
      }
      return () => {
          window.removeEventListener('pointermove', handleGlobalMove); window.removeEventListener('pointerup', handleGlobalUp); window.removeEventListener('touchend', handleGlobalUp);
      };
  }, [isPanning, draggingId, view, panStart, localPositions, isStreamMode]); 

  // MODO STREAM
  if (isStreamMode) {
    // Usa o scale da view sincronizada para os tokens manterem proporção correta
    const tokenScale = syncedView?.scale || view.scale || 1;
    
    return (
      <div 
        ref={containerRef}
        className="w-screen h-screen bg-black overflow-hidden"
        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
      >
        <div 
          ref={worldRef} 
          className="absolute origin-top-left will-change-transform"
          style={{ 
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transition: 'transform 0.15s ease-out'
          }}
        >
          <div className="relative inline-block">
            {hasMap ? (
              <img 
                src={mapSettings.url} 
                alt="Mapa" 
                draggable={false}
                onLoad={handleImageLoad}
                className="block max-w-none pointer-events-none select-none"
                style={{ minWidth: '100px' }}
              />
            ) : (
              <div className="w-[1920px] h-[1080px] bg-[#0a0a0a] flex items-center justify-center">
                <div className="w-96 h-96 rounded-full border-8 border-white/5"></div>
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
                  isDragging={false}
                  onMouseDown={() => {}}
                  onUpdateToken={() => {}}
                  mapScale={tokenScale}
                  isStreamMode={true}
                />
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // MODO NORMAL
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
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white border border-white/10" onClick={() => {
                      const newView = { ...view, scale: Math.max(0.1, view.scale - 0.2) };
                      setView(newView);
                      if (isHost) saveViewToFirebase(newView);
                    }}><ZoomOut size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white border border-white/10" onClick={() => centerMap()} title="Centralizar Mapa"><Maximize size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white border border-white/10" onClick={() => {
                      const newView = { ...view, scale: Math.min(5, view.scale + 0.2) };
                      setView(newView);
                      if (isHost) saveViewToFirebase(newView);
                    }}><ZoomIn size={16} /></Button>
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
                className="absolute origin-top-left will-change-transform"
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
                            style={{ minWidth: '100px' }}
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