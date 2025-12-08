import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BookOpen, User, Shield, Crown, MousePointer2, Crosshair, 
  Zap, Sparkles, Package, Map, Camera, Lock, Users, Search, 
  MessageSquare, Dices, Move, Music, FileText
} from 'lucide-react';

const TutorialModal = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-6xl h-[90vh] flex flex-col p-0 shadow-2xl overflow-hidden">
        
        {/* HEADER */}
        <DialogHeader className="p-6 border-b border-[#2a2a2a] bg-[#0f0f0f]">
            <DialogTitle className="text-3xl text-white font-serif flex items-center gap-3">
                <div className="bg-[#b91c1c] p-2 rounded-lg shadow-[0_0_15px_rgba(185,28,28,0.3)]">
                    <BookOpen className="text-white w-6 h-6" />
                </div>
                <div>
                    <span className="block leading-none">Manual de Campo</span>
                    <span className="text-[#555] text-xs font-sans font-normal uppercase tracking-widest">Guia Completo v3.0</span>
                </div>
            </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
            <Tabs defaultValue="inicio" className="flex-1 flex flex-col md:flex-row">
                
                {/* SIDEBAR DE NAVEGAÇÃO */}
                <div className="md:w-72 bg-[#0f0f0f] border-r border-[#2a2a2a] p-4 overflow-y-auto">
                    <TabsList className="flex flex-col h-auto bg-transparent gap-2 w-full">
                        <TabsTrigger value="inicio" className="w-full justify-start px-4 py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#333] rounded-lg transition-all">
                            <Shield size={18} className="mr-3 text-blue-400"/> Primeiros Passos
                        </TabsTrigger>
                        <TabsTrigger value="ficha" className="w-full justify-start px-4 py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#333] rounded-lg transition-all">
                            <User size={18} className="mr-3 text-green-400"/> Gestão da Ficha
                        </TabsTrigger>
                        <TabsTrigger value="mesa" className="w-full justify-start px-4 py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#333] rounded-lg transition-all">
                            <Map size={18} className="mr-3 text-[#facc15]"/> Mesa Tática & Chat
                        </TabsTrigger>
                        <TabsTrigger value="sistema" className="w-full justify-start px-4 py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#333] rounded-lg transition-all">
                            <Crosshair size={18} className="mr-3 text-red-500"/> Regras & Combate
                        </TabsTrigger>
                        <TabsTrigger value="mestre" className="w-full justify-start px-4 py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#333] rounded-lg transition-all">
                            <Crown size={18} className="mr-3 text-purple-500"/> Grimório do Mestre
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* CONTEÚDO */}
                <div className="flex-1 overflow-y-auto p-8 text-gray-300 bg-[#151515] custom-scrollbar">
                    
                    {/* --- ABA INÍCIO --- */}
                    <TabsContent value="inicio" className="space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-4 font-serif">Bem-vindo à Ordo Realitas</h3>
                            <p className="text-lg leading-relaxed">
                                O <strong>RPG FÁCIL</strong> é um VTT (Virtual Tabletop) moderno focado em agilidade e imersão para sistemas de investigação paranormal. 
                                Diferente de fichas estáticas, aqui tudo está conectado: sua vida, seus itens e seus dados interagem em tempo real com o mestre e os outros jogadores.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-[#0a0a0a] p-6 rounded-xl border border-[#333] hover:border-blue-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><FileText className="text-blue-500"/> 1. Crie</h4>
                                <p className="text-sm text-gray-400">Monte seu agente do zero ou carregue uma ficha existente. Recomendamos o <strong>Login com Google</strong> para não perder suas fichas.</p>
                            </div>
                            <div className="bg-[#0a0a0a] p-6 rounded-xl border border-[#333] hover:border-green-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Users className="text-green-500"/> 2. Conecte</h4>
                                <p className="text-sm text-gray-400">Entre na sala usando o código fornecido pelo Mestre. Tudo é sincronizado via nuvem instantaneamente.</p>
                            </div>
                            <div className="bg-[#0a0a0a] p-6 rounded-xl border border-[#333] hover:border-red-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Dices className="text-red-500"/> 3. Jogue</h4>
                                <p className="text-sm text-gray-400">Role dados, mova seu token no mapa e use habilidades com um clique. O sistema cuida da matemática.</p>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA FICHA --- */}
                    <TabsContent value="ficha" className="space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2"><User className="text-green-400"/> Gestão do Agente</h3>
                            <p className="text-gray-400">Domine sua ficha e personalize seu avatar.</p>
                        </div>

                        <div className="space-y-6">
                            {/* Seção Foto */}
                            <div className="border-l-4 border-blue-500 bg-[#0a101a] p-6 rounded-r-lg shadow-lg">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-lg"><Camera className="text-blue-400"/> Estúdio de Foto</h4>
                                <p className="text-sm text-gray-300 mb-4">
                                    Sua foto não é apenas um quadrado na ficha. Ela vira seu token na mesa.
                                </p>
                                <ul className="list-disc list-inside text-sm text-gray-400 space-y-2">
                                    <li>Clique no ícone de <strong>Câmera (📷)</strong> na sua foto.</li>
                                    <li>Use os sliders para ajustar <strong>Zoom</strong>, <strong>Posição X</strong> e <strong>Posição Y</strong>.</li>
                                    <li><strong>Dica Pro:</strong> Sua foto terá uma animação de respiração suave enquanto você estiver saudável.</li>
                                </ul>
                            </div>

                            {/* Grid Inventário e Rituais */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-[#0a0a0a] p-5 rounded-xl border border-[#333]">
                                    <strong className="text-green-400 block mb-3 flex items-center gap-2 text-lg"><Package/> Inventário Avançado</strong>
                                    <ul className="space-y-2 text-sm text-gray-400">
                                        <li className="flex gap-2"><span className="text-green-500 font-bold">✓</span> Patente e Crédito calculados automaticamente.</li>
                                        <li className="flex gap-2"><span className="text-green-500 font-bold">✓</span> Limite de carga baseado na Força.</li>
                                        <li className="flex gap-2"><span className="text-green-500 font-bold">✓</span> <strong>Equipar:</strong> Clique no Escudo/Mão para equipar. Apenas itens equipados somam na Defesa/RD.</li>
                                        <li className="flex gap-2"><span className="text-green-500 font-bold">✓</span> <strong>Transferir:</strong> Use a seta (➡️) para enviar um item para a ficha de outro jogador na sala.</li>
                                    </ul>
                                </div>

                                <div className="bg-[#0a0a0a] p-5 rounded-xl border border-[#333]">
                                    <strong className="text-purple-400 block mb-3 flex items-center gap-2 text-lg"><Sparkles/> Rituais & Poderes</strong>
                                    <ul className="space-y-2 text-sm text-gray-400">
                                        <li className="flex gap-2"><span className="text-purple-500 font-bold">✓</span> Clique na varinha para conjurar.</li>
                                        <li className="flex gap-2"><span className="text-purple-500 font-bold">✓</span> Escolha entre versão <strong>Normal</strong>, <strong>Discente</strong> ou <strong>Verdadeiro</strong>.</li>
                                        <li className="flex gap-2"><span className="text-purple-500 font-bold">✓</span> O sistema desconta o PE e exibe o efeito completo no chat.</li>
                                        <li className="flex gap-2"><span className="text-purple-500 font-bold">✓</span> Contagem automática de limite de perícias e rituais por NEX.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA MESA --- */}
                    <TabsContent value="mesa" className="space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2"><Map className="text-[#facc15]"/> Mesa Tática</h3>
                            <p className="text-gray-400">Interação em tempo real no campo de batalha.</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <div className="bg-[#0f0f0f] p-4 rounded-lg flex gap-4 items-start border border-[#2a2a2a]">
                                <div className="bg-[#facc15]/10 p-3 rounded-full"><MousePointer2 className="text-[#facc15]" size={24} /></div>
                                <div>
                                    <strong className="text-white text-lg">Navegação Fluida</strong>
                                    <p className="text-sm text-gray-400 mt-1">
                                        A mesa funciona como um mapa infinito.
                                        <br/>• <strong>Zoom:</strong> Gire a roda do mouse para aproximar/afastar.
                                        <br/>• <strong>Pan:</strong> Clique e segure em qualquer lugar vazio para arrastar a visão.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-[#0f0f0f] p-4 rounded-lg flex gap-4 items-start border border-[#2a2a2a]">
                                <div className="bg-blue-500/10 p-3 rounded-full"><User className="text-blue-500" size={24} /></div>
                                <div>
                                    <strong className="text-white text-lg">Tokens (Moedas)</strong>
                                    <p className="text-sm text-gray-400 mt-1">
                                        Seu personagem é representado por um token circular (moeda) na mesa.
                                        <br/>• <strong>Tamanho Constante:</strong> O token ajusta sua escala automaticamente. Ao dar zoom no mapa, o token não vira um gigante pixelado.
                                        <br/>• <strong>Mover:</strong> Arraste para posicionar. A movimentação é sincronizada para todos.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                <div className="bg-[#0f0f0f] p-4 rounded-lg border border-[#2a2a2a]">
                                    <strong className="text-white flex items-center gap-2 mb-2"><MessageSquare size={16}/> Chat & Sussurros</strong>
                                    <p className="text-xs text-gray-400">
                                        O chat é integrado. Para enviar uma mensagem privada, selecione o nome do jogador na caixa de seleção "Enviar para". Sua foto aparecerá ao lado da mensagem.
                                    </p>
                                </div>
                                <div className="bg-[#0f0f0f] p-4 rounded-lg border border-[#2a2a2a]">
                                    <strong className="text-white flex items-center gap-2 mb-2"><Dices size={16}/> Bandeja de Dados</strong>
                                    <p className="text-xs text-gray-400">
                                        Precisa rolar algo fora da ficha (ex: 2d8 de dano mental)? Clique no botão <strong>"Dados"</strong> no topo da tela para abrir a bandeja manual.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA SISTEMA --- */}
                    <TabsContent value="sistema" className="space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2"><Crosshair className="text-red-500"/> O Sistema é o Juiz</h3>
                            <p className="text-gray-400">Como a automação ajuda seu jogo.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-red-900/40 bg-[#1a0505] p-5 rounded-lg">
                                <h4 className="text-red-400 font-bold mb-2 text-lg">Penalidades Automáticas</h4>
                                <p className="text-sm text-gray-300 mb-3">
                                    O sistema lê suas condições e status para ajustar os dados:
                                </p>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-400">
                                    <li className="bg-black/20 p-2 rounded">🤕 <strong>Fraco:</strong> -1 dado em testes físicos.</li>
                                    <li className="bg-black/20 p-2 rounded">🤢 <strong>Debilitado:</strong> -2 dados em testes físicos.</li>
                                    <li className="bg-black/20 p-2 rounded">😨 <strong>Abalado:</strong> -1 dado em testes mentais.</li>
                                    <li className="bg-black/20 p-2 rounded">🏋️ <strong>Sobrepeso:</strong> -2 dados em testes físicos se passar da carga.</li>
                                </ul>
                            </div>

                            <div className="border border-blue-900/40 bg-[#0a101a] p-5 rounded-lg">
                                <h4 className="text-blue-400 font-bold mb-2 flex items-center gap-2 text-lg"><Dices/> Combate 1-Clique</h4>
                                <p className="text-sm text-gray-300">
                                    Na aba Armas, clique no botão <strong>ATACAR</strong>. O sistema:
                                    <br/>1. Verifica se a arma usa Luta ou Pontaria.
                                    <br/>2. Soma seus bônus, buffs e subtrai penalidades.
                                    <br/>3. Rola o acerto e calcula o crítico automaticamente.
                                    <br/>4. Exibe o dano base e o tipo de dano no chat.
                                </p>
                            </div>

                            <div className="border border-yellow-900/40 bg-[#1a1005] p-5 rounded-lg">
                                <h4 className="text-yellow-400 font-bold mb-2 flex items-center gap-2 text-lg"><Zap/> Buffs Temporários</h4>
                                <p className="text-sm text-gray-300">
                                    Clicou no ícone de <strong>Raio (⚡)</strong>? Use isso para adicionar efeitos que não estão na ficha base.
                                    <br/>Ex: <em>"Ritual de Ódio: +2 em Ataque"</em> ou <em>"Colete Temporário: +5 RD Físico"</em>.
                                </p>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA MESTRE --- */}
                    <TabsContent value="mestre" className="space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-2xl font-bold text-purple-500 mb-2 flex items-center gap-2"><Crown/> Ferramentas do Narrador</h3>
                            <p className="text-gray-400">Recursos exclusivos para quem narra.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Lock size={16}/> Sala Segura</h4>
                                <p className="text-xs text-gray-400">
                                    Use o <strong>Cadeado</strong> no topo da tela para trancar a sessão e impedir novos jogadores. Ideal para streamers.
                                </p>
                            </div>

                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Map size={16}/> Mapa Tático</h4>
                                <p className="text-xs text-gray-400">
                                    Use o botão <strong>Mapa</strong> para colar o link de uma imagem da web. Você pode ligar/desligar o Grid e ajustar a cor das linhas.
                                </p>
                            </div>

                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Move size={16}/> Tokens & Monstros</h4>
                                <p className="text-xs text-gray-400">
                                    Adicione tokens de monstros (Bestiário). Clique com o botão direito (ou pressione) em um token para <strong>Mudar o Tamanho</strong> ou <strong>Ocultar</strong> dos jogadores.
                                </p>
                            </div>
                            
                             <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Music size={16}/> DJ & Áudio</h4>
                                <p className="text-xs text-gray-400">
                                    O Player de Áudio permite tocar músicas do Youtube ou arquivos locais. Todos na sala ouvem em sincronia.
                                </p>
                            </div>

                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Search size={16}/> Handouts (Pistas)</h4>
                                <p className="text-xs text-gray-400">
                                    Envie imagens para a tela de todos. Os jogadores podem clicar em "Salvar" para guardar a pista no Mural pessoal deles.
                                </p>
                            </div>

                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Zap size={16}/> Level Up</h4>
                                <p className="text-xs text-gray-400">
                                    No painel vermelho (dentro da ficha de um jogador), altere o NEX dele. Isso dispara um aviso épico de "LEVEL UP" na tela do jogador.
                                </p>
                            </div>
                        </div>
                    </TabsContent>

                </div>
            </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TutorialModal;