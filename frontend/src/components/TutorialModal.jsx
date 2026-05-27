import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BookOpen, User, Shield, Crown, MousePointer2, Crosshair, 
  Zap, Sparkles, Package, Map, Camera, Lock, Users, Search, 
  MessageSquare, Dices, Move, Music, FileText, AlertTriangle, 
  ArrowRight, Wrench, Skull, Eye
} from 'lucide-react';

const TutorialModal = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a] max-w-6xl h-[90vh] w-[95vw] md:w-full flex flex-col p-0 shadow-2xl overflow-hidden">
        
        {/* HEADER */}
        <DialogHeader className="p-4 md:p-6 border-b border-[#2a2a2a] bg-[#0f0f0f] shrink-0">
            <DialogTitle className="text-2xl md:text-3xl text-white font-serif flex items-center gap-3">
                <div className="bg-[#b91c1c] p-2 rounded-lg shadow-[0_0_15px_rgba(185,28,28,0.3)]">
                    <BookOpen className="text-white w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                    <span className="block leading-none">Manual de Campo</span>
                    <span className="text-[#555] text-[10px] md:text-xs font-sans font-normal uppercase tracking-widest">Protocolo v3.5 // Ordo Realitas</span>
                </div>
            </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row min-h-0">
            <Tabs defaultValue="inicio" className="flex-1 flex flex-col md:flex-row min-h-0">
                
                {/* SIDEBAR DE NAVEGAÇÃO (HORIZONAL NO MOBILE / VERTICAL NO DESKTOP) */}
                <div className="w-full md:w-72 bg-[#0f0f0f] border-b md:border-b-0 md:border-r border-[#2a2a2a] p-2 md:p-4 overflow-x-auto md:overflow-y-auto shrink-0 scrollbar-hide">
                    <TabsList className="flex flex-row md:flex-col h-auto bg-transparent gap-2 w-max md:w-full justify-start">
                        <TabsTrigger value="inicio" className="justify-center md:justify-start px-3 md:px-4 py-2.5 md:py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#b91c1c]/50 rounded-lg transition-all whitespace-nowrap text-xs md:text-sm shrink-0">
                            <Shield size={16} className="mr-2 md:mr-3 text-blue-400"/> Protocolo Inicial
                        </TabsTrigger>
                        <TabsTrigger value="ficha" className="justify-center md:justify-start px-3 md:px-4 py-2.5 md:py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#10b981]/50 rounded-lg transition-all whitespace-nowrap text-xs md:text-sm shrink-0">
                            <User size={16} className="mr-2 md:mr-3 text-green-400"/> Gestão do Agente
                        </TabsTrigger>
                        <TabsTrigger value="inventario" className="justify-center md:justify-start px-3 md:px-4 py-2.5 md:py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-[#facc15]/50 rounded-lg transition-all whitespace-nowrap text-xs md:text-sm shrink-0">
                            <Package size={16} className="mr-2 md:mr-3 text-[#facc15]"/> Arsenal & Itens
                        </TabsTrigger>
                        <TabsTrigger value="mesa" className="justify-center md:justify-start px-3 md:px-4 py-2.5 md:py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-blue-500/50 rounded-lg transition-all whitespace-nowrap text-xs md:text-sm shrink-0">
                            <Map size={16} className="mr-2 md:mr-3 text-blue-500"/> Mesa Tática
                        </TabsTrigger>
                        <TabsTrigger value="sistema" className="justify-center md:justify-start px-3 md:px-4 py-2.5 md:py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-red-500/50 rounded-lg transition-all whitespace-nowrap text-xs md:text-sm shrink-0">
                            <Crosshair size={16} className="mr-2 md:mr-3 text-red-500"/> Combate & Regras
                        </TabsTrigger>
                        <TabsTrigger value="mestre" className="justify-center md:justify-start px-3 md:px-4 py-2.5 md:py-4 data-[state=active]:bg-[#2a2a2a] text-gray-400 data-[state=active]:text-white border border-transparent data-[state=active]:border-purple-500/50 rounded-lg transition-all whitespace-nowrap text-xs md:text-sm shrink-0">
                            <Crown size={16} className="mr-2 md:mr-3 text-purple-500"/> Área do Mestre
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* CONTEÚDO COM ROLAGEM VERTICAL INDEPENDENTE */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 text-gray-300 bg-[#151515] custom-scrollbar min-h-0">
                    
                    {/* --- ABA INÍCIO --- */}
                    <TabsContent value="inicio" className="space-y-6 md:space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 font-serif">Bem-vindo à Ordo Realitas</h3>
                            <p className="text-base md:text-lg leading-relaxed text-gray-400">
                                O <strong>RPG FÁCIL</strong> é um VTT focado em agilidade para investigação paranormal. 
                                Diferente de planilhas estáticas, aqui sua vida, inventário e dados interagem em tempo real com a mesa.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:grid-cols-3 md:gap-6">
                            <div className="bg-[#0a0a0a] p-5 md:p-6 rounded-xl border border-[#333] hover:border-blue-500/30 transition-colors group">
                                <div className="bg-blue-900/20 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                                    <FileText className="text-blue-500"/>
                                </div>
                                <h4 className="text-white font-bold mb-2">1. Crie seu Agente</h4>
                                <p className="text-xs md:text-sm text-gray-400">Classes, Trilhas e Origens automatizadas. O sistema calcula PV, PE e SAN baseado no seu NEX.</p>
                            </div>
                            <div className="bg-[#0a0a0a] p-5 md:p-6 rounded-xl border border-[#333] hover:border-green-500/30 transition-colors group">
                                <div className="bg-green-900/20 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                                    <Users className="text-green-500"/>
                                </div>
                                <h4 className="text-white font-bold mb-2">2. Conecte-se</h4>
                                <p className="text-xs md:text-sm text-gray-400">Use o código da sala. Tudo é salvo na nuvem instantaneamente. Se cair, é só voltar.</p>
                            </div>
                            <div className="bg-[#0a0a0a] p-5 md:p-6 rounded-xl border border-[#333] hover:border-red-500/30 transition-colors group">
                                <div className="bg-red-900/20 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                                    <Dices className="text-red-500"/>
                                </div>
                                <h4 className="text-white font-bold mb-2">3. Investigue</h4>
                                <p className="text-xs md:text-sm text-gray-400">Role dados com um clique, mova seu token no mapa e receba pistas (handouts) do mestre.</p>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA FICHA --- */}
                    <TabsContent value="ficha" className="space-y-6 md:space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-2"><User className="text-green-400"/> Gestão do Agente</h3>
                            <p className="text-gray-400 text-sm md:text-base">Personalização visual e mecânica do seu personagem.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:grid-cols-2 md:gap-6">
                            {/* TOKEN STUDIO */}
                            <div className="border border-[#2a2a2a] bg-[#0a0a0a] p-5 md:p-6 rounded-lg">
                                <h4 className="text-white font-bold mb-3 flex items-center gap-2 text-base md:text-lg"><Camera className="text-blue-400"/> Estúdio de Token</h4>
                                <p className="text-xs md:text-sm text-gray-300 mb-4">
                                    Sua foto de perfil vira seu token na mesa.
                                </p>
                                <ul className="space-y-3 text-xs md:text-sm text-gray-400">
                                    <li className="flex gap-2 bg-[#151515] p-2 rounded border border-[#2a2a2a]">
                                        <Camera size={16} className="mt-0.5 text-blue-400 shrink-0"/>
                                        <span>Clique no ícone de câmera na foto para abrir os controles de <strong>Zoom</strong> e <strong>Posição X/Y</strong>.</span>
                                    </li>
                                    <li className="flex gap-2 bg-[#151515] p-2 rounded border border-[#2a2a2a]">
                                        <Sparkles size={16} className="mt-0.5 text-[#facc15] shrink-0"/>
                                        <span><strong>Dica:</strong> Use imagens PNG com fundo transparente para um token profissional. O sistema aceita imagens grandes e as comprime automaticamente.</span>
                                    </li>
                                </ul>
                            </div>

                            {/* PERÍCIAS E RITUAIS */}
                            <div className="border border-[#2a2a2a] bg-[#0a0a0a] p-5 md:p-6 rounded-lg">
                                <h4 className="text-white font-bold mb-3 flex items-center gap-2 text-base md:text-lg"><Zap className="text-purple-400"/> Automação</h4>
                                <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> <span><strong>Perícias:</strong> O sistema trava se você tentar treinar mais perícias do que seu limite (Classe + INT).</span></li>
                                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> <span><strong>Rituais:</strong> Ocultistas têm contagem automática de rituais conhecidos e círculos disponíveis por NEX.</span></li>
                                    <li className="flex gap-2"><ArrowRight size={14} className="mt-1 shrink-0"/> <span><strong>Level Up:</strong> Quando o mestre subir seu NEX, um aviso aparecerá e seus PV/PE/SAN serão recalculados.</span></li>
                                </ul>
                            </div>
                        </div>
                    </TabsContent>

                     {/* --- ABA INVENTÁRIO --- */}
                     <TabsContent value="inventario" className="space-y-6 md:space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-2"><Package className="text-[#facc15]"/> Arsenal e Logística</h3>
                            <p className="text-gray-400 text-sm md:text-base">O sistema de inventário mais avançado da Ordem.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:grid-cols-2 md:gap-6">
                            <div className="bg-[#0a0a0a] p-4 md:p-5 rounded-xl border border-[#333]">
                                <strong className="text-white block mb-3 text-base md:text-lg">Categorias & Patente</strong>
                                <div className="space-y-3 text-xs md:text-sm text-gray-400">
                                    <p>O sistema cruza sua Patente com os itens que você carrega:</p>
                                    <div className="flex gap-2 my-2">
                                        <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-[10px] md:text-xs text-white">CAT I</span>
                                        <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-[10px] md:text-xs text-white">CAT II</span>
                                        <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-[10px] md:text-xs text-white">CAT III</span>
                                        <span className="bg-[#151515] border border-[#333] px-2 py-1 rounded text-[10px] md:text-xs text-white">CAT IV</span>
                                    </div>
                                    <p>Se você exceder o limite da sua patente, o número ficará <span className="text-red-500 font-bold">Vermelho</span>.</p>
                                    <div className="bg-red-900/20 border border-red-900/50 p-2 rounded flex gap-2 mt-2">
                                        <AlertTriangle className="text-red-500 w-4 h-4 shrink-0"/>
                                        <span className="text-[11px] md:text-xs">Modificações aumentam a categoria da arma automaticamente. Fique atento!</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#0a0a0a] p-4 md:p-5 rounded-xl border border-[#333]">
                                <strong className="text-white block mb-3 text-base md:text-lg">Ações de Item</strong>
                                <ul className="space-y-3 text-xs md:text-sm text-gray-400">
                                    <li className="flex items-center gap-2">
                                        <Wrench className="text-[#facc15] w-4 h-4 shrink-0"/> 
                                        <span><strong>Modificar:</strong> Clique na chave de boca para adicionar acessórios (Mira, Calibre Grosso, etc).</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <ArrowRight className="text-blue-400 w-4 h-4 shrink-0"/> 
                                        <span><strong>Transferir:</strong> Envie um item direto para o inventário de outro jogador na mesa.</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Shield className="text-green-400 w-4 h-4 shrink-0"/> 
                                        <span><strong>Equipar:</strong> Itens só dão bônus de Defesa ou Perícia se estiverem equipados.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA MESA --- */}
                    <TabsContent value="mesa" className="space-y-6 md:space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-2"><Map className="text-blue-500"/> Mesa Tática</h3>
                            <p className="text-gray-400 text-sm md:text-base">Onde a investigação acontece.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-[#0f0f0f] p-4 rounded-lg flex gap-4 items-start border border-[#2a2a2a]">
                                {/* CORREÇÃO: Removido o md:size e aplicado classes do Tailwind */}
                                <div className="bg-blue-500/10 p-2.5 md:p-3 rounded-full shrink-0">
                                    <MousePointer2 className="text-blue-500 w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <strong className="text-white text-base md:text-lg">Navegação</strong>
                                    <p className="text-xs md:text-sm text-gray-400 mt-1">
                                        • <strong>Zoom:</strong> Roda do mouse ou gesto de pinça no mobile.
                                        <br/>• <strong>Pan (Arrastar Mapa):</strong> Clique/Toque e segure em qualquer área vazia.
                                        <br/>• <strong>Mover Token:</strong> Arraste seu personagem. Todos veem o movimento em tempo real.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-[#0f0f0f] p-4 rounded-lg flex gap-4 items-start border border-[#2a2a2a]">
                                {/* CORREÇÃO: Removido o md:size e aplicado classes do Tailwind */}
                                <div className="bg-yellow-500/10 p-2.5 md:p-3 rounded-full shrink-0">
                                    <MessageSquare className="text-[#facc15] w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <strong className="text-white text-base md:text-lg">Comunicação</strong>
                                    <p className="text-xs md:text-sm text-gray-400 mt-1">
                                        • <strong>Chat Público:</strong> Mensagens visíveis para todos.
                                        <br/>• <strong>Sussurro:</strong> Selecione um jogador no dropdown "Enviar para". Sua foto aparecerá ao lado da mensagem privada.
                                        <br/>• <strong>Dados Manuais:</strong> Use o botão <Dices className="inline w-3 h-3"/> no topo para rolagens avulsas.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA SISTEMA --- */}
                    <TabsContent value="sistema" className="space-y-6 md:space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-2"><Crosshair className="text-red-500"/> O Sistema é o Juiz</h3>
                            <p className="text-gray-400 text-sm md:text-base">Deixe a matemática com a gente.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="border border-red-900/40 bg-[#1a0505] p-4 md:p-5 rounded-lg">
                                <h4 className="text-red-400 font-bold mb-2 text-base md:text-lg">Combate 1-Clique</h4>
                                <p className="text-xs md:text-sm text-gray-300 mb-3">
                                    Não perca tempo somando dados.
                                </p>
                                <ul className="list-disc list-inside text-xs md:text-sm text-gray-400 space-y-2">
                                    <li>Vá na aba <strong>Armas</strong>.</li>
                                    <li>Clique no botão <strong>ATACAR</strong>.</li>
                                    <li>O sistema rola o acerto (D20 + Perícia + Bônus) e mostra o Dano e o Crítico no chat automaticamente.</li>
                                </ul>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="border border-[#333] bg-[#0f0f0f] p-4 rounded-lg">
                                    <strong className="text-white mb-2 block text-sm md:text-base">Condições Automáticas</strong>
                                    <p className="text-[11px] md:text-xs text-gray-400 mb-2">Se você marcar uma condição na sua ficha, o sistema ajusta seus dados:</p>
                                    <div className="flex flex-wrap gap-2 text-[9px] md:text-[10px] uppercase font-bold">
                                        <span className="bg-red-900/30 text-red-400 px-2 py-1 rounded border border-red-900">Fraco (-1 Dado)</span>
                                        <span className="bg-purple-900/30 text-purple-400 px-2 py-1 rounded border border-purple-900">Abalado (-1 Mental)</span>
                                    </div>
                                </div>

                                <div className="border border-[#333] bg-[#0f0f0f] p-4 rounded-lg">
                                    <strong className="text-white mb-2 block text-sm md:text-base flex items-center gap-2"><Zap size={14} className="text-yellow-500"/> Buffs Temporários</strong>
                                    <p className="text-[11px] md:text-xs text-gray-400">
                                        Use o botão de Raio na ficha para adicionar bônus temporários (ex: <em>"Ritual de Ódio: +2 Ataque"</em>).
                                    </p>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* --- ABA MESTRE --- */}
                    <TabsContent value="mestre" className="space-y-6 md:space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-purple-500 mb-2 flex items-center gap-2"><Crown/> Ferramentas do Narrador</h3>
                            <p className="text-gray-400 text-sm md:text-base">Poder absoluto sobre a realidade.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Bestiário */}
                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm md:text-base"><Skull size={16} className="text-red-400"/> Bestiário & Ameaças</h4>
                                <p className="text-[11px] md:text-xs text-gray-400 mb-2">
                                    Invoque monstros prontos ou crie os seus.
                                </p>
                                <ul className="text-[11px] md:text-xs text-gray-500 list-disc list-inside space-y-1">
                                    <li>Tokens de monstros têm status ocultos dos players.</li>
                                    <li>Suporte para upload de imagens próprias.</li>
                                    <li>Monstros podem ser movidos e têm vida própria.</li>
                                </ul>
                            </div>

                            {/* Mapa */}
                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm md:text-base"><Map size={16} className="text-blue-400"/> Controle de Mapa</h4>
                                <p className="text-[11px] md:text-xs text-gray-400 mb-2">
                                    Altere o cenário em tempo real.
                                </p>
                                <ul className="text-[11px] md:text-xs text-gray-500 list-disc list-inside space-y-1">
                                    <li>Cole a URL de qualquer imagem para mudar o chão.</li>
                                    <li>Ligue/Desligue o Grid e ajuste a cor das linhas.</li>
                                    <li>Ajuste a escala (tamanho dos quadrados) para tokens gigantes.</li>
                                </ul>
                            </div>

                            {/* Handouts */}
                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm md:text-base"><Search size={16} className="text-yellow-400"/> Handouts (Pistas)</h4>
                                <p className="text-[11px] md:text-xs text-gray-400 mb-2">
                                    Envie imagens para a tela de todos.
                                </p>
                                <ul className="text-[11px] md:text-xs text-gray-500 list-disc list-inside space-y-1">
                                    <li><strong>Infinito:</strong> Sem limite de peso. Envie quantas imagens quiser.</li>
                                    <li><strong>Upload:</strong> Envie arquivos direto do seu PC.</li>
                                    <li><strong>Mural:</strong> Jogadores podem salvar pistas na ficha.</li>
                                </ul>
                            </div>

                            {/* Segurança */}
                            <div className="bg-[#0a0a0a] p-4 rounded border border-[#333] hover:border-purple-500/30 transition-colors">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm md:text-base"><Lock size={16} className="text-green-400"/> Sala Segura</h4>
                                <p className="text-[11px] md:text-xs text-gray-400">
                                    Use o cadeado no topo para trancar a sala. Ninguém entra, ideal para proteger a sessão de invasores.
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